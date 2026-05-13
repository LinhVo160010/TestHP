'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type FormState = { name: string; email: string; password: string; confirm: string };
type Errors = Partial<FormState>;

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Minimum 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setServerError('');

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });

    if (!res.ok) {
      const { error } = await res.json();
      setServerError(error ?? 'Registration failed.');
      setLoading(false);
      return;
    }

    const signInResult = await signIn('credentials', { email: form.email, password: form.password, redirect: false });
    if (signInResult?.error) {
      setServerError('Account created but sign-in failed. Please log in manually.');
      setLoading(false);
      router.push('/auth/login');
      return;
    }
    router.push('/account');
    router.refresh();
  };

  const field = (key: keyof FormState, type = 'text', placeholder = '') => ({
    type,
    value: form[key],
    placeholder,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
    className: `w-full border-b bg-transparent py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/25 ${
      errors[key] ? 'border-red-400' : 'border-charcoal/20 focus:border-gold'
    }`,
  });

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-charcoal items-center justify-center p-16">
        <div className="text-center">
          <p className="font-serif text-gold text-3xl tracking-[0.2em] italic mb-4">Hai Pham</p>
          <div className="w-8 h-px bg-gold/40 mx-auto mb-6" />
          <p className="text-cream/40 text-sm tracking-widest uppercase">Join the Club</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-cream">
        <div className="w-full max-w-sm">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Create Account</p>
          <h1 className="font-serif text-3xl text-charcoal mb-10">Join Hai Pham</h1>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {[
              { key: 'name' as const, label: 'Full Name', type: 'text', ph: 'Your name' },
              { key: 'email' as const, label: 'Email', type: 'email', ph: 'your@email.com' },
              { key: 'password' as const, label: 'Password', type: 'password', ph: '8+ characters' },
              { key: 'confirm' as const, label: 'Confirm Password', type: 'password', ph: 'Repeat password' },
            ].map(({ key, label, type, ph }) => (
              <div key={key}>
                <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-2">{label}</label>
                <input {...field(key, type, ph)} />
                {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
              </div>
            ))}

            {serverError && (
              <p className="text-red-500 text-xs leading-relaxed">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-charcoal text-cream text-xs tracking-[0.25em] uppercase py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-charcoal/50">
            Already a member?{' '}
            <Link href="/auth/login" className="text-gold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
