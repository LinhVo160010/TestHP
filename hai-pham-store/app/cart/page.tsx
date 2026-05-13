'use client';

import { useEffect, useState } from 'react';
import { useCartStore, cartTotal } from '@/lib/cart';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clear } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => setMounted(true), []);

  const total = cartTotal(items);

  const handleCheckout = async () => {
    if (!session) {
      router.push('/auth/login?callbackUrl=/cart');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error ?? 'Checkout failed. Please try again.');
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Review</p>
        <h1 className="font-serif text-4xl text-charcoal">Your Cart</h1>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-charcoal/40 text-lg mb-6">Your cart is empty.</p>
          <Link
            href="/products"
            className="inline-block bg-charcoal text-cream text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2">
            <div className="divide-y divide-charcoal/8">
              {items.map((item) => (
                <div key={item.id} className="flex gap-6 py-6">
                  <div
                    className="w-24 h-32 shrink-0 rounded-sm"
                    style={{ backgroundColor: item.placeholderColor }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="font-serif text-lg text-charcoal">{item.name}</p>
                        <p className="text-xs text-charcoal/40 mt-0.5">{item.category}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-charcoal/25 hover:text-charcoal/60 transition-colors shrink-0"
                        aria-label="Remove"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-charcoal/15">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-charcoal/50 hover:text-charcoal transition-colors"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm text-charcoal">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-charcoal/50 hover:text-charcoal transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-gold font-semibold">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={clear}
              className="mt-4 text-xs tracking-[0.2em] uppercase text-charcoal/30 hover:text-charcoal/60 transition-colors"
            >
              Clear Cart
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 shadow-sm sticky top-24">
              <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-6">Order Summary</p>

              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-charcoal/60 truncate pr-2">
                      {item.name} ×{item.quantity}
                    </span>
                    <span className="text-charcoal shrink-0">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-charcoal/10 pt-4 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Total</span>
                  <span className="font-serif text-2xl text-charcoal">${total}</span>
                </div>
              </div>

              {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full bg-charcoal text-cream text-xs tracking-[0.25em] uppercase py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Redirecting…' : session ? 'Checkout with Stripe' : 'Login to Checkout'}
              </button>

              <Link
                href="/products"
                className="block text-center mt-4 text-xs tracking-[0.2em] uppercase text-charcoal/40 hover:text-gold transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
