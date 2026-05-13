const values = [
  {
    title: 'Quality First',
    desc: 'Every piece is selected for its craftsmanship — premium fabrics, precise tailoring, enduring construction.',
  },
  {
    title: 'Timeless Style',
    desc: 'We curate garments that transcend seasons, building a wardrobe that grows with you over the years.',
  },
  {
    title: 'Modern Gentleman',
    desc: 'We celebrate men who take pride in how they present themselves, without ever sacrificing comfort.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-charcoal text-cream py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-6">Our Story</p>
          <h1 className="font-serif text-5xl md:text-6xl max-w-2xl leading-tight">
            Born from a love of
            <br />
            <span className="text-gold italic">fine craftsmanship.</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-charcoal/65 text-lg leading-relaxed mb-6">
              Hai Pham was founded with a singular vision: to bring elevated menswear
              to the modern man. We believe that how you dress is an extension of who
              you are — a statement made without words.
            </p>
            <p className="text-charcoal/65 text-lg leading-relaxed mb-6">
              Every item in our collection is hand-selected by our team, with a
              relentless focus on fabric, fit, and finish. We source from the finest
              mills and workshops, partnering with artisans who share our commitment
              to excellence.
            </p>
            <p className="text-charcoal/65 text-lg leading-relaxed">
              From boardroom essentials to weekend staples, Hai Pham is your trusted
              partner in building a wardrobe that works as hard as you do.
            </p>
          </div>

          {/* Decorative block */}
          <div className="relative h-72 md:h-96">
            <div className="absolute inset-0 bg-charcoal" />
            <div className="absolute inset-6 border border-gold/25 flex items-center justify-center">
              <div className="text-center">
                <p className="font-serif text-gold text-3xl tracking-[0.2em] italic mb-2">
                  Hai Pham
                </p>
                <div className="w-8 h-px bg-gold/40 mx-auto" />
                <p className="text-cream/30 text-xs tracking-[0.3em] uppercase mt-3">
                  Est. 2018
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4">
              What We Stand For
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ title, desc }) => (
              <div key={title} className="text-center px-8 py-10 border border-charcoal/8">
                <div className="w-8 h-px bg-gold mx-auto mb-8" />
                <h3 className="font-serif text-xl text-charcoal mb-4">{title}</h3>
                <p className="text-charcoal/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
