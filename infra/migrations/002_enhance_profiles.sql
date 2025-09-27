-- Enhanced profiles table with additional fields for user management

-- Add additional fields to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS onboarded BOOLEAN DEFAULT FALSE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS subscription_tier TEXT DEFAULT 'free';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_active TIMESTAMP WITH TIME ZONE;

-- Create rate limiting table for login attempts and API usage
CREATE TABLE IF NOT EXISTS public.rate_limits (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    identifier TEXT NOT NULL, -- email, IP, or user_id
    action TEXT NOT NULL, -- 'login', 'api_request', etc.
    attempts INTEGER DEFAULT 1,
    window_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for rate limiting performance
CREATE INDEX IF NOT EXISTS idx_rate_limits_identifier_action ON public.rate_limits(identifier, action);
CREATE INDEX IF NOT EXISTS idx_rate_limits_expires_at ON public.rate_limits(expires_at);

-- Create function to clean up expired rate limits
CREATE OR REPLACE FUNCTION cleanup_expired_rate_limits()
RETURNS void AS $$
BEGIN
    DELETE FROM public.rate_limits WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Add RLS policies for rate_limits table
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Allow service role to manage rate limits (for server-side operations)
CREATE POLICY "Service role can manage rate limits" ON public.rate_limits
    FOR ALL USING (auth.role() = 'service_role');

-- Create user activity tracking table
CREATE TABLE IF NOT EXISTS public.user_activities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users ON DELETE CASCADE NOT NULL,
    activity_type TEXT NOT NULL, -- 'login', 'logout', 'page_view', 'ai_request'
    activity_data JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for user activity
CREATE INDEX IF NOT EXISTS idx_user_activities_user_id ON public.user_activities(user_id);
CREATE INDEX IF NOT EXISTS idx_user_activities_type ON public.user_activities(activity_type);
CREATE INDEX IF NOT EXISTS idx_user_activities_created_at ON public.user_activities(created_at DESC);

-- RLS for user activities
ALTER TABLE public.user_activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own activities" ON public.user_activities
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage activities" ON public.user_activities
    FOR ALL USING (auth.role() = 'service_role');

-- Add trigger to update last_active on profile
CREATE OR REPLACE FUNCTION update_user_last_active()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.profiles
    SET last_active = NOW()
    WHERE id = NEW.user_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_last_active_trigger
    AFTER INSERT ON public.user_activities
    FOR EACH ROW
    EXECUTE FUNCTION update_user_last_active();

-- Create function to get or create rate limit record
CREATE OR REPLACE FUNCTION get_or_create_rate_limit(
    p_identifier TEXT,
    p_action TEXT,
    p_window_minutes INTEGER DEFAULT 15,
    p_max_attempts INTEGER DEFAULT 5
)
RETURNS TABLE(current_attempts INTEGER, is_limited BOOLEAN) AS $$
DECLARE
    window_start TIMESTAMP WITH TIME ZONE;
    current_count INTEGER;
    existing_record RECORD;
BEGIN
    window_start := NOW() - (p_window_minutes || ' minutes')::INTERVAL;

    -- Clean up expired records first
    DELETE FROM public.rate_limits
    WHERE expires_at < NOW();

    -- Get existing record within the window
    SELECT * INTO existing_record
    FROM public.rate_limits
    WHERE identifier = p_identifier
      AND action = p_action
      AND window_start >= window_start
    ORDER BY window_start DESC
    LIMIT 1;

    IF existing_record IS NULL THEN
        -- Create new record
        INSERT INTO public.rate_limits (identifier, action, attempts, expires_at)
        VALUES (p_identifier, p_action, 1, NOW() + (p_window_minutes || ' minutes')::INTERVAL);

        RETURN QUERY SELECT 1, FALSE;
    ELSE
        -- Update existing record
        current_count := existing_record.attempts + 1;

        UPDATE public.rate_limits
        SET attempts = current_count
        WHERE id = existing_record.id;

        RETURN QUERY SELECT current_count, current_count > p_max_attempts;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;