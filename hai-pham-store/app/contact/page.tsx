'use client';

import { useState } from 'react';

type FormState = { name: string; email: string; message: string };
type Errors = Partial<FormState>;

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address';
    }
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const field = (key: keyof FormState) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
    className: `w-full border-b bg-transparent py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/30 ${
      errors[key] ? 'border-red-400' : 'border-charcoal/20 focus:border-gold'
    }`,
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-charcoal text-cream py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-6">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl">Contact Us</h1>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Store info */}
          <div>
            <h2 className="font-serif text-2xl text-charcoal mb-10">Visit Our Store</h2>
            <div className="space-y-8 text-charcoal/60">
              {[
                {
                  label: 'Address',
                  content: (
                    <>
                      123 Fashion Street
                      <br />
                      Ho Chi Minh City, Vietnam
                    </>
                  ),
                },
                {
                  label: 'Hours',
                  content: (
                    <>
                      Monday – Friday: 9:00 – 20:00
                      <br />
                      Saturday: 9:00 – 21:00
                      <br />
                      Sunday: 10:00 – 18:00
                    </>
                  ),
                },
                { label: 'Phone', content: '+84 28 1234 5678' },
                { label: 'Email', content: 'hello@haipham.vn' },
              ].map(({ label, content }) => (
                <div key={label}>
                  <p className="text-xs tracking-[0.2em] uppercase text-gold mb-2">{label}</p>
                  <p className="text-sm leading-relaxed">{content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="flex flex-col justify-center h-full py-12">
                <div className="w-10 h-px bg-gold mb-8" />
                <h2 className="font-serif text-3xl text-charcoal mb-4">Thank you.</h2>
                <p className="text-charcoal/55 text-lg leading-relaxed">
                  We&apos;ve received your message and will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-3">
                    Name
                  </label>
                  <input type="text" placeholder="Your name" {...field('name')} />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-3">
                    Email
                  </label>
                  <input type="email" placeholder="your@email.com" {...field('email')} />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-3">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    {...field('message')}
                    className={field('message').className + ' resize-none'}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-charcoal text-cream text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
