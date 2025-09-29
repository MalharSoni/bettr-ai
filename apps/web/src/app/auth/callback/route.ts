import { createServerSupabaseClient } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // User successfully authenticated
      // Check if user profile exists, create if not
      const { data: profile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', data.user.id)
        .single();

      if (!profile) {
        // Create user profile
        await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            username: data.user.email?.split('@')[0] || null,
          });
      }

      // Redirect to the intended page or dashboard
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Auth failed or no code, redirect to login with error
  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}