---
title: 'Hai Pham – Cart & Stripe Checkout'
type: 'feature'
created: '2026-05-13'
status: 'done'
baseline_commit: 'NO_VCS'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The site has no way to purchase — users can browse products but cannot add to cart or pay.

**Approach:** Add a Zustand cart store (persisted to localStorage), a slide-in CartDrawer, a /cart page, Stripe Checkout for payment, and a webhook that marks orders paid in Supabase. Authentication is required to checkout.

## Boundaries & Constraints

**Always:**
- Zustand with persist middleware for cart (localStorage key: `hai-pham-cart`)
- Stripe Checkout (hosted redirect) — not Stripe Elements
- Order created in Supabase after Stripe session creation; webhook marks it paid
- Prices in cents for Stripe; display in dollars in UI
- Auth required for checkout; unauthenticated users redirected to login

**Ask First:**
- Guest checkout (no login required)
- Stripe Elements / embedded checkout
- Moving products from static array to Supabase

**Never:**
- Storing raw card data
- Skipping Stripe signature verification in webhook

</frozen-after-approval>

## Code Map

- `hai-pham-store/supabase/orders-schema.sql` -- orders + order_items DDL
- `hai-pham-store/lib/cart.ts` -- Zustand store: items, isOpen, add/remove/updateQty/clear/open/close
- `hai-pham-store/lib/stripe.ts` -- Stripe server client singleton
- `hai-pham-store/components/AddToCartButton.tsx` -- client button, calls addItem + opens drawer
- `hai-pham-store/components/CartButton.tsx` -- bag icon with count badge in Navbar
- `hai-pham-store/components/CartDrawer.tsx` -- slide-in cart: items, qty controls, checkout CTA
- `hai-pham-store/components/ProductCard.tsx` -- add AddToCartButton below price
- `hai-pham-store/components/Navbar.tsx` -- add CartButton to desktop + mobile
- `hai-pham-store/app/layout.tsx` -- add CartDrawer inside AuthProvider
- `hai-pham-store/app/cart/page.tsx` -- full cart view with checkout button
- `hai-pham-store/app/api/checkout/session/route.ts` -- POST: create Stripe session + pending order
- `hai-pham-store/app/api/webhooks/stripe/route.ts` -- POST: verify sig, mark order paid
- `hai-pham-store/app/order-confirmation/page.tsx` -- success page after Stripe redirect

## Tasks & Acceptance

**Execution:**
- [x] Install zustand stripe
- [x] `supabase/orders-schema.sql` -- orders + order_items tables -- DB layer
- [x] `lib/cart.ts` -- Zustand store with persist -- cart state
- [x] `lib/stripe.ts` -- Stripe client -- payment layer
- [x] `components/AddToCartButton.tsx` -- add to cart + open drawer -- product interaction
- [x] `components/CartButton.tsx` -- bag icon + count badge -- nav shortcut
- [x] `components/CartDrawer.tsx` -- full cart UI with checkout -- cart management
- [x] `components/ProductCard.tsx` -- include AddToCartButton -- product card
- [x] `components/Navbar.tsx` -- CartButton added -- nav update
- [x] `app/layout.tsx` -- CartDrawer in shell -- always-available drawer
- [x] `app/cart/page.tsx` -- full cart page -- dedicated cart view
- [x] `app/api/checkout/session/route.ts` -- Stripe session + order record -- checkout API
- [x] `app/api/webhooks/stripe/route.ts` -- webhook + order status update -- payment confirmation
- [x] `app/order-confirmation/page.tsx` -- success page -- post-payment UX

**Acceptance Criteria:**
- Given any product card, when "Add to Cart" is clicked, then the item appears in CartDrawer and badge increments
- Given the CartDrawer, when quantity +/- is clicked, then quantity updates and total recalculates
- Given an unauthenticated user, when Checkout is clicked, then they are redirected to login
- Given a logged-in user with items, when Checkout is clicked, then they are redirected to Stripe hosted checkout
- Given Stripe calls the webhook with checkout.session.completed, then the order status updates to paid in Supabase
- Given Stripe redirects to /order-confirmation, then a success message is shown

## Verification

**Commands:**
- `cd hai-pham-store && npm run build` -- expected: exit 0
