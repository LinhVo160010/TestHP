import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="min-h-[calc(100vh-4rem)] bg-charcoal flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-8">
            New Collection 2026
          </p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl lg:text-8xl leading-tight max-w-3xl mb-8">
            Dress with
            <br />
            <span className="text-gold italic">Purpose.</span>
          </h1>
          <p className="text-cream/50 text-lg max-w-md mb-12 leading-relaxed">
            Refined menswear crafted for the gentleman who values quality, style,
            and timeless elegance.
          </p>
          <Link
            href="/products"
            className="inline-block bg-gold text-charcoal text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-cream transition-colors font-semibold"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Curated Picks</p>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal">
              Featured Pieces
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:block text-xs tracking-[0.2em] uppercase text-charcoal/40 hover:text-gold transition-colors pb-1 border-b border-charcoal/20 hover:border-gold"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/products"
            className="text-xs tracking-[0.2em] uppercase text-charcoal/40 hover:text-gold transition-colors pb-1 border-b border-charcoal/20"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-charcoal text-cream py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-8">Our Philosophy</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-10 leading-tight">
            Style is not about trends.
            <br />
            <span className="text-gold italic">It is about character.</span>
          </h2>
          <p className="text-cream/50 text-lg leading-relaxed max-w-2xl mx-auto">
            At Hai Pham, every garment is chosen with care — built to last,
            designed to impress, and crafted for men who refuse to compromise.
          </p>
        </div>
      </section>
    </>
  );
}
