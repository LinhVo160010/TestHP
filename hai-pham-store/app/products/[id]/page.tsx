import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct, products } from '@/lib/products';
import AddToCartButton from '@/components/AddToCartButton';
import WishlistButton from '@/components/WishlistButton';
import ReviewSection from '@/components/ReviewSection';

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(Number(id));
  if (!product) notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal/5">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute top-4 right-4">
            <WishlistButton productId={product.id} size="md" />
          </div>
          <span className="absolute bottom-4 left-4 text-xs tracking-[0.15em] uppercase bg-gold text-charcoal px-3 py-1 font-medium">
            {product.category}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">{product.category}</p>
          <h1 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">{product.name}</h1>
          <p className="font-serif text-2xl text-gold mb-6">${product.price}</p>

          <p className="text-charcoal/60 leading-relaxed mb-8">{product.description}</p>

          {/* Sizes */}
          <div className="mb-8">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-3">Select Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <label key={size} className="cursor-pointer">
                  <input type="radio" name="size" value={size} className="sr-only peer" />
                  <span className="inline-block border border-charcoal/20 px-4 py-2 text-sm text-charcoal/70 hover:border-gold hover:text-gold peer-checked:border-gold peer-checked:text-gold peer-checked:bg-gold/5 transition-colors">
                    {size}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <AddToCartButton product={product} fullWidth />
          </div>

          {/* Details list */}
          <div className="mt-10 pt-8 border-t border-charcoal/10 space-y-3">
            <div className="flex items-start gap-3 text-sm text-charcoal/50">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
              Free shipping on orders over $200
            </div>
            <div className="flex items-start gap-3 text-sm text-charcoal/50">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
              </svg>
              30-day returns & exchanges
            </div>
            <div className="flex items-start gap-3 text-sm text-charcoal/50">
              <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              Authenticity guaranteed
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-20 pt-12 border-t border-charcoal/10">
        <ReviewSection productId={product.id} />
      </div>
    </div>
  );
}
