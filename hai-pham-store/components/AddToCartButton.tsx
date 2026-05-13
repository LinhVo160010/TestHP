'use client';

import { useCartStore } from '@/lib/cart';
import type { Product } from '@/lib/products';

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <button
      onClick={() => addItem(product)}
      className="w-full mt-3 bg-charcoal text-cream text-xs tracking-[0.2em] uppercase py-3 hover:bg-gold hover:text-charcoal transition-colors font-semibold"
    >
      Add to Cart
    </button>
  );
}
