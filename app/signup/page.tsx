'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '../components/Navigation';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signup, user, loading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <>
        <Navigation />
        <main className="relative z-10 pt-28 md:pt-32 pb-16 px-5 flex justify-center items-center min-h-[50vh]">
          <p className="text-[#6e6e73]">Loading…</p>
        </main>
      </>
    );
  }

  if (user) {
    router.replace('/book-court');
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setSubmitting(true);
    const result = await signup(email.trim(), password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.replace('/book-court');
  }

  return (
    <>
      <Navigation />
      <main className="relative z-10 w-full min-h-screen px-5 md:px-10 flex flex-col items-center pb-16" style={{ paddingTop: '230px' }}>
        <div className="w-full max-w-[420px] lg:max-w-[520px] flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 lg:mb-4 text-center bg-gradient-to-r from-[#FF6B35] to-[#FFB347] bg-clip-text text-transparent">
            Blazin&apos; Paddles
          </h1>
          <p className="text-center text-[#6e6e73] text-base md:text-lg lg:text-xl" style={{ marginBottom: '40px' }}>
            Reserve your pickleball court with ease
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8 text-center text-[#6e6e73]">
            Sign up
          </h2>
          <form
            onSubmit={handleSubmit}
            className="w-full bg-transparent rounded-[28px] p-8"
          >
          {error && (
            <div className="mb-6 p-4 rounded-[16px] bg-[#FF3B30]/10 text-[#FF3B30] text-sm font-medium">
              {error}
            </div>
          )}
          <div className="mb-6">
            <label className="block text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full p-4 lg:p-5 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 text-base lg:text-lg focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
            />
          </div>
          <div className="mb-8">
            <label className="block text-sm md:text-base lg:text-lg font-medium text-[#6e6e73] mb-2">Password (min 6 characters)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full p-4 lg:p-5 rounded-[20px] border-2 border-[rgba(255,107,53,0.2)] bg-white/80 text-base lg:text-lg focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-[rgba(255,107,53,0.1)]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 lg:py-5 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white font-semibold text-lg lg:text-xl shadow-[0_8px_24px_rgba(255,107,53,0.3)] hover:shadow-[0_12px_32px_rgba(255,107,53,0.4)] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300"
          >
            {submitting ? 'Creating account…' : 'Sign up'}
          </button>
          <p className="mt-6 text-center text-[#6e6e73] text-sm md:text-base lg:text-lg">
            Already have an account?{' '}
            <Link href="/login" className="text-[#FF6B35] font-semibold hover:underline">
              Log in
            </Link>
          </p>
          </form>
        </div>
      </main>
    </>
  );
}
