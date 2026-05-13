import { Product } from '@/lib/products';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Image placeholder */}
      <div
        className="w-full aspect-[3/4] relative flex items-end p-4"
        style={{ backgroundColor: product.placeholderColor }}
      >
        <span className="text-xs tracking-[0.15em] uppercase bg-gold text-charcoal px-3 py-1 font-medium">
          {product.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-serif text-lg text-charcoal mb-2 group-hover:text-gold transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal/50 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <p className="text-gold font-semibold tracking-wide">${product.price}</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
