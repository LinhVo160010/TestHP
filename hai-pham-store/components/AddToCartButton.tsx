'use client';

import { useCartStore } from '@/lib/cart';
import type { Product } from '@/lib/products';

export default function AddToCartButton({ product, fullWidth }: { product: Product; fullWidth?: boolean }) {
  const { addItem, open } = useCartStore();

  return (
    <button
      onClick={() => { addItem(product); open(); }}
      className={`${fullWidth ? 'w-full' : 'w-full mt-3'} bg-charcoal text-cream text-xs tracking-[0.2em] uppercase py-3 hover:bg-gold hover:text-charcoal transition-colors font-semibold`}
    >
      Add to Cart
    </button>
  );
}
