'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import CartButton from './CartButton';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl tracking-[0.2em] text-gold uppercase">
          Hai Pham
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs tracking-[0.2em] uppercase transition-colors hover:text-gold ${
                pathname === href ? 'text-gold' : 'text-cream/70'
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Cart */}
          <CartButton />

          {/* Auth */}
          {session ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-cream/70 hover:text-gold transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-gold text-charcoal flex items-center justify-center text-xs font-semibold">
                  {session.user?.name?.[0]?.toUpperCase() ?? 'U'}
                </span>
                <span className="hidden lg:block">{session.user?.name?.split(' ')[0]}</span>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-10 w-48 bg-white shadow-xl border border-charcoal/8 py-2 z-50">
                  <Link
                    href="/account"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/70 hover:text-gold hover:bg-cream transition-colors"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/70 hover:text-gold hover:bg-cream transition-colors"
                  >
                    Wishlist
                  </Link>
                  <div className="border-t border-charcoal/8 my-1" />
                  <button
                    onClick={() => { setUserMenuOpen(false); signOut({ callbackUrl: '/' }); }}
                    className="w-full text-left px-4 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/70 hover:text-gold hover:bg-cream transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="text-xs tracking-[0.2em] uppercase text-cream/70 hover:text-gold transition-colors border border-cream/20 hover:border-gold px-4 py-1.5"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile: cart + hamburger */}
        <div className="md:hidden flex items-center gap-4">
          <CartButton />
          <button
            className="flex flex-col gap-[6px] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80' : 'max-h-0'}`}>
        <nav className="bg-charcoal border-t border-cream/10 px-6 py-5 flex flex-col gap-5">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`text-xs tracking-[0.2em] uppercase transition-colors ${pathname === href ? 'text-gold' : 'text-cream/70'}`}
            >
              {label}
            </Link>
          ))}
          <div className="border-t border-cream/10 pt-4">
            {session ? (
              <>
                <Link href="/account" onClick={() => setOpen(false)} className="block text-xs tracking-[0.2em] uppercase text-cream/70 mb-4">
                  My Account ({session.user?.name?.split(' ')[0]})
                </Link>
                <button
                  onClick={() => { setOpen(false); signOut({ callbackUrl: '/' }); }}
                  className="text-xs tracking-[0.2em] uppercase text-cream/40"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link href="/auth/login" onClick={() => setOpen(false)} className="text-xs tracking-[0.2em] uppercase text-cream/70">
                Login
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
