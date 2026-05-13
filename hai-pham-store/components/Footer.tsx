import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/60">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="font-serif text-gold text-xl tracking-[0.2em] uppercase mb-3">
              Hai Pham
            </p>
            <p className="text-sm leading-relaxed text-cream/40">
              Refined menswear for the modern gentleman.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-5">Navigate</p>
            <nav className="flex flex-col gap-3">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm hover:text-gold transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-5">Visit Us</p>
            <p className="text-sm leading-relaxed">
              123 Fashion Street<br />
              Ho Chi Minh City, Vietnam
            </p>
            <p className="text-sm mt-3 leading-relaxed">
              Mon–Sat · 9:00 – 21:00<br />
              Sunday · 10:00 – 18:00
            </p>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 text-xs text-cream/25 text-center tracking-widest">
          © {new Date().getFullYear()} HAI PHAM. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
