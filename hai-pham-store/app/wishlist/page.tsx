'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProduct } from '@/lib/products';
import { useCartStore } from '@/lib/cart';
import type { Product } from '@/lib/products';

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { addItem, open } = useCartStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login?callbackUrl=/wishlist');
      return;
    }
    if (status === 'authenticated') {
      fetch('/api/wishlist')
        .then((r) => r.json())
        .then((data: { product_id: number }[]) => {
          if (Array.isArray(data)) {
            const items = data.map((w) => getProduct(w.product_id)).filter(Boolean) as Product[];
            setProducts(items);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [status, router]);

  const removeFromWishlist = async (productId: number) => {
    await fetch(`/api/wishlist/${productId}`, { method: 'DELETE' });
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  if (status === 'loading' || loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <p className="text-charcoal/30 text-sm">Loading wishlist…</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Saved Items</p>
        <h1 className="font-serif text-4xl text-charcoal">My Wishlist</h1>
        {session?.user?.name && (
          <p className="text-charcoal/40 text-sm mt-2">{products.length} saved {products.length === 1 ? 'item' : 'items'}</p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-charcoal/30 text-sm mb-6">Your wishlist is empty.</p>
          <Link
            href="/products"
            className="inline-block text-xs tracking-[0.25em] uppercase bg-charcoal text-cream px-10 py-4 hover:bg-gold hover:text-charcoal transition-colors"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white shadow-sm group">
              <Link href={`/products/${product.id}`} className="block relative aspect-[3/4] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute bottom-3 left-3 text-xs tracking-[0.15em] uppercase bg-gold text-charcoal px-3 py-1">
                  {product.category}
                </span>
              </Link>
              <div className="p-4">
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-serif text-charcoal group-hover:text-gold transition-colors">{product.name}</h3>
                </Link>
                <p className="text-gold font-semibold text-sm mt-1 mb-4">${product.price}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => { addItem(product); open(); }}
                    className="flex-1 bg-charcoal text-cream text-xs tracking-[0.15em] uppercase py-2.5 hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="border border-charcoal/15 px-3 hover:border-red-300 hover:text-red-400 transition-colors text-charcoal/30"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
