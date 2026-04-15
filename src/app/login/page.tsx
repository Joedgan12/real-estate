'use client';

import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Validate form
      if (!email || !password) {
        setError('Please fill in all fields');
        setIsLoading(false);
        return;
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address');
        setIsLoading(false);
        return;
      }

      // Simulate login
      await login(email, password);

      // Redirect to dashboard chooser
      router.push('/');
    } catch (err) {
      setError('Invalid email or password. Try: demo@example.com / password123');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center px-4 py-12">
      {/* Back Button */}
      <div className="absolute top-8 left-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:underline font-semibold"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>
      </div>

      <div className="w-full max-w-md">
        {/* Logo / Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-4xl">real_estate_agent</span>
          </div>
          <h1 className="text-3xl font-headline text-on-surface mb-2">Sign In to KROS</h1>
          <p className="text-on-surface-variant">Access your property portfolio</p>
        </div>

        {/* Login Card */}
        <div className="bg-surface-container rounded-2xl shadow-xl p-8 border border-outline/30">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error/20 border border-error rounded-2xl">
              <p className="text-error text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-on-surface mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                disabled={isLoading}
              />
              <p className="mt-1 text-xs text-on-surface-variant">Try: demo@example.com</p>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-on-surface mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-outline bg-surface text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                disabled={isLoading}
              />
              <p className="mt-1 text-xs text-on-surface-variant">Try: password123</p>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-outline"
                  disabled={isLoading}
                />
                <span className="text-on-surface-variant">Remember me</span>
              </label>
              <button
                type="button"
                disabled={isLoading}
                className="text-primary hover:underline font-semibold disabled:opacity-50"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-on-primary py-3 rounded-2xl font-semibold hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                  Signing in...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">login</span>
                  Sign In
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-outline"></div>
              <span className="text-xs text-on-surface-variant uppercase font-semibold">or</span>
              <div className="flex-1 h-px bg-outline"></div>
            </div>

            {/* Social Login Options */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="py-2.5 px-4 rounded-lg border border-outline hover:bg-surface-bright transition-all flex items-center justify-center gap-2 font-semibold text-on-surface"
              >
                <span className="text-base">f</span>
                Facebook
              </button>
              <button
                type="button"
                className="py-2.5 px-4 rounded-lg border border-outline hover:bg-surface-bright transition-all flex items-center justify-center gap-2 font-semibold text-on-surface"
              >
                <span className="material-symbols-outlined text-base">mail</span>
                Google
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center border-t border-outline pt-6">
            <p className="text-on-surface-variant mb-2">Don't have an account?</p>
            <Link
              href="/signup"
              className="text-primary font-semibold hover:underline flex items-center justify-center gap-2"
            >
              Create account
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Demo Info */}
        <div className="mt-8 p-4 bg-outline/10 rounded-2xl border border-outline/30">
          <p className="text-xs text-on-surface-variant text-center">
            <strong>Demo Credentials:</strong>
            <br />
            Email: demo@example.com
            <br />
            Password: password123
          </p>
        </div>
      </div>
    </div>
  );
}
