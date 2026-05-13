---
title: 'Hai Pham Store – Showcase Website'
type: 'feature'
created: '2026-05-12'
status: 'in-review'
baseline_commit: 'NO_VCS'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Hai Pham, a men's clothing store, has no online presence. Potential customers cannot discover the brand, browse products, or find contact information without physically visiting the store.

**Approach:** Build a modern, elegant Next.js showcase website with four pages (Home, Products, About, Contact), seeded with sample men's clothing products, using an upscale color palette and clean typography — no cart or checkout required.

## Boundaries & Constraints

**Always:**
- Next.js 14+ App Router with TypeScript
- Tailwind CSS for all styling — no inline styles, no separate CSS files except globals
- Fully responsive (mobile-first)
- Elegant color palette: deep charcoal (#1C1C1E) primary, gold accent (#C9A84C), cream background (#F8F5F0)
- Sample product data stored as a static TypeScript array (no external API or database)
- Four pages only: Home, Products, About, Contact

**Ask First:**
- Any request to add a cart, checkout, or payment flow
- Adding a CMS or database backend
- Adding authentication

**Never:**
- Shopping cart or e-commerce checkout functionality
- External API calls for products
- Additional pages beyond the four specified

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Product grid load | 8 sample products in static array | All products rendered as cards with image placeholder, name, category, price | N/A — static data, no failure path |
| Mobile nav | Viewport < 768px | Hamburger menu toggles navigation links | Menu closes on link click |
| Contact form submit | User fills name/email/message | Shows success message (no backend — client-only) | Required-field validation before submit |

</frozen-after-approval>

## Code Map

- `hai-pham-store/` -- Next.js project root (to be scaffolded)
- `hai-pham-store/app/layout.tsx` -- Root layout: font import, global nav, footer
- `hai-pham-store/app/page.tsx` -- Home page: hero, featured products strip, brand tagline
- `hai-pham-store/app/products/page.tsx` -- Products page: full grid of all sample products
- `hai-pham-store/app/about/page.tsx` -- About page: brand story, values
- `hai-pham-store/app/contact/page.tsx` -- Contact page: form + store info
- `hai-pham-store/lib/products.ts` -- Static sample product data array (8 items)
- `hai-pham-store/components/Navbar.tsx` -- Responsive nav with mobile hamburger
- `hai-pham-store/components/Footer.tsx` -- Footer with links and brand name
- `hai-pham-store/components/ProductCard.tsx` -- Reusable card: image placeholder, name, category, price
- `hai-pham-store/tailwind.config.ts` -- Custom color tokens (charcoal, gold, cream)

## Tasks & Acceptance

**Execution:**
- [x] `hai-pham-store/` -- Scaffold via `npx create-next-app@latest` with TypeScript, Tailwind, App Router, no src/ dir -- project foundation
- [x] `hai-pham-store/tailwind.config.ts` -- Add custom color tokens: `charcoal`, `gold`, `cream` -- design system foundation
- [x] `hai-pham-store/lib/products.ts` -- Define `Product` type and export array of 8 sample men's clothing items (name, category, price, description, image placeholder color) -- data layer
- [x] `hai-pham-store/components/Navbar.tsx` -- Build responsive nav: logo left, links right on desktop, hamburger on mobile -- site-wide navigation
- [x] `hai-pham-store/components/Footer.tsx` -- Simple footer: brand name, nav links, tagline -- site-wide footer
- [x] `hai-pham-store/components/ProductCard.tsx` -- Card component with colored placeholder image area, product name, category badge, price -- reusable product display
- [x] `hai-pham-store/app/layout.tsx` -- Compose root layout with Navbar + Footer, import Google Font (Playfair Display for headings, Inter for body) -- global shell
- [x] `hai-pham-store/app/page.tsx` -- Home: full-height hero with headline + CTA button, featured 4-product strip, brand statement section -- landing page
- [x] `hai-pham-store/app/products/page.tsx` -- Products: page heading, 4-column responsive grid of all 8 ProductCards -- catalog page
- [x] `hai-pham-store/app/about/page.tsx` -- About: brand story copy, two-column layout (text + decorative element), values list -- brand page
- [x] `hai-pham-store/app/contact/page.tsx` -- Contact: left column store info, right column form (name, email, message) with client-side validation and success state -- contact page

**Acceptance Criteria:**
- Given any viewport, when the site loads, then the layout is responsive with no horizontal scroll at 320px+
- Given the Products page, when rendered, then all 8 sample products are visible with name, category, price, and image placeholder
- Given the Contact form, when submitted with empty required fields, then validation errors appear without page reload
- Given the Contact form, when submitted with valid input, then a success message replaces the form
- Given mobile viewport, when the hamburger is tapped, then the nav menu opens and closes correctly
- Given any page, when the design is assessed, then the charcoal/gold/cream palette is consistently applied across nav, headings, accents, and backgrounds

## Design Notes

**Color palette:**
- Background: `#F8F5F0` (warm cream) — page backgrounds
- Primary text / nav: `#1C1C1E` (deep charcoal)
- Accent / highlights: `#C9A84C` (muted gold) — buttons, borders, badges
- Secondary surface: `#FFFFFF` — cards

**Typography:**
- Headings: Playfair Display (serif) — conveys heritage and elegance
- Body: Inter (sans-serif) — clean legibility

**Hero section:** Full-viewport height, charcoal background, large Playfair Display headline in cream, gold CTA button.

**ProductCard:** White card, subtle shadow on hover, gold category badge, Playfair Display product name.

## Verification

**Commands:**
- `cd hai-pham-store && npm run build` -- expected: exit 0, no TypeScript errors
- `npm run dev` -- expected: site loads at localhost:3000 with all four routes accessible
