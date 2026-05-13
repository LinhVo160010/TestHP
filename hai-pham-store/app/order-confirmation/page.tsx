'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCartStore } from '@/lib/cart';
import Link from 'next/link';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const clear = useCartStore((s) => s.clear);

  useEffect(() => {
    if (sessionId) clear();
  }, [sessionId, clear]);

  return (
    <div className="max-w-lg mx-auto px-6 py-24 text-center">
      {/* Checkmark */}
      <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-8">
        <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>

      <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4">Order Confirmed</p>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Thank You.</h1>
      <p className="text-charcoal/55 text-lg leading-relaxed mb-10">
        Your order has been received and is being processed. You will receive a
        confirmation email shortly.
      </p>

      {sessionId && (
        <p className="text-charcoal/30 text-xs mb-10 font-mono">
          Ref: {sessionId.slice(0, 24)}…
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/products"
          className="inline-block bg-charcoal text-cream text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account"
          className="inline-block border border-charcoal/20 text-charcoal text-xs tracking-[0.25em] uppercase px-10 py-4 hover:border-gold hover:text-gold transition-colors font-semibold"
        >
          My Account
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-charcoal/40 text-sm">Loading…</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
