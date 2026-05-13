'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Product } from '@/lib/products';
import AddToCartButton from './AddToCartButton';
import WishlistButton from './WishlistButton';

export default function ProductCard({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="block relative w-full aspect-[3/4] overflow-hidden">
        {!imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full" style={{ backgroundColor: product.placeholderColor }} />
        )}
        <span className="absolute bottom-4 left-4 text-xs tracking-[0.15em] uppercase bg-gold text-charcoal px-3 py-1 font-medium">
          {product.category}
        </span>
        <div className="absolute top-3 right-3">
          <WishlistButton productId={product.id} />
        </div>
      </Link>

      {/* Info */}
      <div className="p-5">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-serif text-lg text-charcoal mb-2 group-hover:text-gold transition-colors duration-200">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-charcoal/50 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <p className="text-gold font-semibold tracking-wide mb-3">${product.price}</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
