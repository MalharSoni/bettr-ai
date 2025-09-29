import { createBrowserClient, createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const createClient = () => {
  return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
};

export const createServerSupabaseClient = () => {
  const cookieStore = cookies();

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: any) {
        cookieStore.set({ name, value, ...options });
      },
      remove(name: string, options: any) {
        cookieStore.set({ name, value: '', ...options });
      },
    },
  });
};

// Helper function to check rate limits
export const checkRateLimit = async (
  identifier: string,
  action: string,
  windowMinutes: number = 15,
  maxAttempts: number = 5
): Promise<{ allowed: boolean; attempts: number }> => {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase.rpc('get_or_create_rate_limit', {
    p_identifier: identifier,
    p_action: action,
    p_window_minutes: windowMinutes,
    p_max_attempts: maxAttempts,
  });

  if (error) {
    console.error('Rate limit check failed:', error);
    return { allowed: true, attempts: 0 }; // Fail open
  }

  const result = data?.[0];
  return {
    allowed: !result?.is_limited,
    attempts: result?.current_attempts || 0,
  };
};

// Helper function to log user activity
export const logUserActivity = async (
  userId: string,
  activityType: string,
  activityData: Record<string, any> = {},
  ipAddress?: string,
  userAgent?: string
) => {
  const supabase = createServerSupabaseClient();

  await supabase.from('user_activities').insert({
    user_id: userId,
    activity_type: activityType,
    activity_data: activityData,
    ip_address: ipAddress,
    user_agent: userAgent,
  });
};