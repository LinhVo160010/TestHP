'use client';

import { useState, useRef } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type FormState = { name: string; email: string; password: string; confirm: string };
type Errors = Partial<FormState>;

export default function RegisterPage() {
  const router = useRouter();

  // Step 1: registration form
  const [form, setForm] = useState<FormState>({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  // Step 2: verification
  const [step, setStep] = useState<'form' | 'verify'>('form');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [verifyError, setVerifyError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setServerError(data.error ?? 'Registration failed.');
      return;
    }

    setStep('verify');
  };

  const handleCodeChange = (i: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    setVerifyError('');
    if (digit && i < 5) inputRefs.current[i + 1]?.focus();
  };

  const handleCodeKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
  };

  const handleCodePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('');
    const next = ['', '', '', '', '', ''];
    digits.forEach((d, i) => { next[i] = d; });
    setCode(next);
    inputRefs.current[Math.min(digits.length, 5)]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 6) { setVerifyError('Please enter the full 6-digit code.'); return; }

    setVerifying(true);
    setVerifyError('');

    const res = await fetch('/api/auth/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email, code: fullCode }),
    });

    const data = await res.json();

    if (!res.ok) {
      setVerifyError(data.error ?? 'Verification failed.');
      setVerifying(false);
      return;
    }

    // Auto sign-in
    const signInResult = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (signInResult?.error) {
      router.push('/auth/login');
      return;
    }

    router.push('/account');
    router.refresh();
  };

  const handleResend = async () => {
    setResending(true);
    setVerifyError('');
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });
    setResending(false);
    if (!res.ok) {
      const d = await res.json();
      setVerifyError(d.error ?? 'Failed to resend. Please try again.');
    } else {
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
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

          {step === 'form' ? (
            <>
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
                  {loading ? 'Sending code…' : 'Continue'}
                </button>
              </form>

              <p className="mt-8 text-center text-sm text-charcoal/50">
                Already a member?{' '}
                <Link href="/auth/login" className="text-gold hover:underline">Sign in</Link>
              </p>
            </>
          ) : (
            <>
              <button
                onClick={() => { setStep('form'); setCode(['', '', '', '', '', '']); setVerifyError(''); }}
                className="flex items-center gap-2 text-xs text-charcoal/40 hover:text-gold transition-colors mb-8"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back
              </button>

              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Verify Email</p>
              <h1 className="font-serif text-3xl text-charcoal mb-3">Check your inbox</h1>
              <p className="text-sm text-charcoal/50 mb-10 leading-relaxed">
                We sent a 6-digit code to <span className="text-charcoal font-medium">{form.email}</span>. Enter it below to complete your registration.
              </p>

              <form onSubmit={handleVerify} className="space-y-8">
                {/* 6-digit code input */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-4">Verification Code</label>
                  <div className="flex gap-3" onPaste={handleCodePaste}>
                    {code.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => { inputRefs.current[i] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleCodeChange(i, e.target.value)}
                        onKeyDown={(e) => handleCodeKeyDown(i, e)}
                        className={`w-full aspect-square text-center text-xl font-semibold text-charcoal border bg-white outline-none transition-colors ${
                          verifyError ? 'border-red-400' : digit ? 'border-gold' : 'border-charcoal/20 focus:border-gold'
                        }`}
                      />
                    ))}
                  </div>
                  {verifyError && <p className="text-red-400 text-xs mt-3">{verifyError}</p>}
                </div>

                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full bg-charcoal text-cream text-xs tracking-[0.25em] uppercase py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {verifying ? 'Verifying…' : 'Verify & Create Account'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-charcoal/40">
                Didn&apos;t receive it?{' '}
                <button
                  onClick={handleResend}
                  disabled={resending}
                  className="text-gold hover:underline disabled:opacity-50"
                >
                  {resending ? 'Resending…' : 'Resend code'}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
