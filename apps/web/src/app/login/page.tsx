'use client';

import { useState } from 'react';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bettr-ai/ui';
import { createClient } from '@/lib/supabase';
import { cacheSet, cacheGet } from '@/lib/redis';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      // Rate limiting check
      const rateLimitKey = `login_attempts:${email}`;
      const attempts = await cacheGet<number>(rateLimitKey) || 0;

      if (attempts >= 5) {
        setError('Too many login attempts. Please wait 15 minutes before trying again.');
        setIsLoading(false);
        return;
      }

      // Send magic link
      const { error: authError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) {
        throw authError;
      }

      // Increment rate limit counter
      await cacheSet(rateLimitKey, attempts + 1, 900); // 15 minutes TTL

      setMessage('Check your email for a magic link to sign in!');
    } catch (err: any) {
      setError(err.message || 'An error occurred while sending the magic link.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome to bettr-ai</CardTitle>
          <CardDescription>
            Enter your email to receive a magic link and sign in
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-error-50 border border-error-200 text-error-700 text-sm">
                {error}
              </div>
            )}

            {message && (
              <div className="p-3 rounded-lg bg-success-50 border border-success-200 text-success-700 text-sm">
                {message}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading || !email}
            >
              {isLoading ? 'Sending magic link...' : 'Send magic link'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              No password required. We'll send you a secure link to sign in.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}