import ProductsClient from '@/components/ProductsClient';
import { products } from '@/lib/products';

export default function ProductsPage() {
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="mb-12 text-center">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4">Our Collection</p>
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
          Men&apos;s Clothing
        </h1>
        <div className="w-10 h-px bg-gold mx-auto" />
      </div>

      <ProductsClient products={products} categories={categories} />
    </div>
  );
}
