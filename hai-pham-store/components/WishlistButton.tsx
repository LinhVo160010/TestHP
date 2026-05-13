'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function WishlistButton({ productId, size = 'sm' }: { productId: number; size?: 'sm' | 'md' }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session) return;
    fetch('/api/wishlist')
      .then((r) => r.json())
      .then((data: { product_id: number }[]) => {
        if (Array.isArray(data)) setSaved(data.some((w) => w.product_id === productId));
      })
      .catch(() => {});
  }, [session, productId]);

  const toggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!session) {
      router.push('/auth/login');
      return;
    }
    setLoading(true);
    try {
      if (saved) {
        await fetch(`/api/wishlist/${productId}`, { method: 'DELETE' });
        setSaved(false);
      } else {
        await fetch('/api/wishlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId }),
        });
        setSaved(true);
      }
    } catch {}
    setLoading(false);
  };

  const iconSize = size === 'md' ? 'w-6 h-6' : 'w-5 h-5';
  const btnSize = size === 'md' ? 'p-2' : 'p-1.5';

  return (
    <button
      onClick={toggle}
      disabled={loading}
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`${btnSize} rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-colors disabled:opacity-50`}
    >
      <svg
        className={`${iconSize} transition-colors`}
        fill={saved ? '#C9A84C' : 'none'}
        stroke={saved ? '#C9A84C' : '#1C1C1E'}
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  );
}
