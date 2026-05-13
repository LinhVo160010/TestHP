# Deferred Work

## Goal B: Cart + Stripe Payment
- Shopping cart state (Zustand or Context)
- Cart drawer + /cart page
- Stripe checkout session API route
- Order confirmation page
- Order records saved to Supabase on payment success
- Order history in account dashboard

## Goal C: Membership Tiers — Upgrade Flow & Benefits
- Tier upgrade UI (Bronze → Silver → Gold)
- Tier-based discount logic at checkout
- Points accumulation per purchase
- Membership badge/card in profile
- Admin page to manage members

## Review Deferred (Auth Phase)
- JWT tier staleness: membership tier changes in DB won't reflect in session until user re-logs-in. Acceptable for MVP; fix by adding a server-side DB lookup on every JWT refresh when tier upgrade is implemented.
- Env var validation at startup: add a startup check that throws if Supabase/NextAuth vars are missing.
- Supabase error logging: auth failures (DB down, service role key expired) surface as generic "invalid credentials" — add server-side logging.

## Goal D: Additional Pages
- Lookbook / Editorial page
- Sale / Promotions page
- Size Guide
- Order tracking page
