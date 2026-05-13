import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="mb-16 text-center">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4">Our Collection</p>
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
          Men&apos;s Clothing
        </h1>
        <div className="w-10 h-px bg-gold mx-auto" />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
