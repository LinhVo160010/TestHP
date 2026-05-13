'use client';

import { Suspense, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const raw = searchParams.get('callbackUrl') ?? '/account';
  const callbackUrl = raw.startsWith('/') ? raw : '/account';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid email or password. Please try again.');
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  return (
    <div className="w-full max-w-sm">
      <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Welcome Back</p>
      <h1 className="font-serif text-3xl text-charcoal mb-10">Sign In</h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-2">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal outline-none focus:border-gold transition-colors placeholder:text-charcoal/25"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-2">
            Password
          </label>
          <input
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className="w-full border-b border-charcoal/20 bg-transparent py-3 text-charcoal outline-none focus:border-gold transition-colors placeholder:text-charcoal/25"
            placeholder="••••••••"
            required
          />
        </div>

        {error && (
          <p className="text-red-500 text-xs leading-relaxed">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-charcoal text-cream text-xs tracking-[0.25em] uppercase py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-charcoal/50">
        No account?{' '}
        <Link href="/auth/register" className="text-gold hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-charcoal items-center justify-center p-16">
        <div className="text-center">
          <p className="font-serif text-gold text-3xl tracking-[0.2em] italic mb-4">Hai Pham</p>
          <div className="w-8 h-px bg-gold/40 mx-auto mb-6" />
          <p className="text-cream/40 text-sm tracking-widest uppercase">Member Portal</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-cream">
        <Suspense fallback={<div className="text-charcoal/40 text-sm">Loading…</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
