'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useCartStore, cartTotal } from '@/lib/cart';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function CartDrawer() {
  const { items, isOpen, close, removeItem, updateQuantity } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => setMounted(true), []);

  const total = cartTotal(items);

  const handleCheckout = async () => {
    if (!session) {
      close();
      router.push('/auth/login?callbackUrl=/cart');
      return;
    }
    setLoading(true);
    setCheckoutError('');
    try {
      const res = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setCheckoutError(data.error ?? 'Checkout failed. Please try again.');
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setCheckoutError('Network error. Please try again.');
      setLoading(false);
    }
  };

  if (!mounted || !isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/50 z-40 backdrop-blur-sm"
        onClick={close}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-cream z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Shopping</p>
            <h2 className="font-serif text-xl text-charcoal">Your Cart</h2>
          </div>
          <button
            onClick={close}
            aria-label="Close cart"
            className="text-charcoal/30 hover:text-charcoal transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-charcoal/40 text-sm mb-4">Your cart is empty.</p>
              <button
                onClick={close}
                className="text-xs tracking-[0.2em] uppercase text-gold border-b border-gold pb-0.5"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-charcoal/8">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  {/* Product image */}
                  <div className="w-16 h-20 shrink-0 relative overflow-hidden rounded-sm bg-charcoal/10">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                    ) : (
                      <div className="w-full h-full" style={{ backgroundColor: item.placeholderColor }} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm text-charcoal truncate">{item.name}</p>
                    <p className="text-xs text-charcoal/40 mb-3">{item.category}</p>
                    <div className="flex items-center justify-between">
                      {/* Qty controls */}
                      <div className="flex items-center border border-charcoal/15">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal/50 hover:text-charcoal transition-colors text-base leading-none"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm text-charcoal">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-charcoal/50 hover:text-charcoal transition-colors text-base leading-none"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-gold font-semibold text-sm">${item.price * item.quantity}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="text-charcoal/20 hover:text-charcoal/60 transition-colors self-start mt-1 shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-charcoal/10 bg-white">
            <div className="flex justify-between items-baseline mb-5">
              <span className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Total</span>
              <span className="font-serif text-xl text-charcoal">${total}</span>
            </div>
            {checkoutError && (
              <p className="text-red-500 text-xs mb-3">{checkoutError}</p>
            )}
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-charcoal text-cream text-xs tracking-[0.25em] uppercase py-4 hover:bg-gold hover:text-charcoal transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Redirecting…' : session ? 'Checkout with Stripe' : 'Login to Checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
