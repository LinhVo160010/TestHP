---
title: 'Hai Pham – Backend, Auth & Account'
type: 'feature'
created: '2026-05-13'
status: 'done'
baseline_commit: 'NO_VCS'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The site is a static showcase with no user accounts, backend, or data persistence. Cart, payment, and membership features all depend on a working auth + database layer.

**Approach:** Add Supabase (PostgreSQL) as the database, NextAuth.js v4 with credentials provider for authentication, and build Login, Register, and Account dashboard pages. Update the Navbar to reflect auth state. Membership tier (Bronze/Silver/Gold) is stored on the user record and displayed in the account page — upgrade flow is deferred.

## Boundaries & Constraints

**Always:**
- NextAuth.js v4, JWT sessions (no DB session adapter)
- Supabase JS client (service role key) for server-side DB ops
- bcryptjs for password hashing — never store plaintext passwords
- Protected routes via Next.js middleware
- Membership tier stored as enum: bronze | silver | gold (default: bronze)

**Ask First:**
- Adding Google/social OAuth providers
- Email verification flow
- Admin dashboard

**Never:**
- Supabase Auth (we use NextAuth instead)
- Prisma or any ORM
- Storing passwords in plaintext or reversible encryption

</frozen-after-approval>

## Code Map

- `hai-pham-store/.env.local.example` -- required environment variables template
- `hai-pham-store/supabase/schema.sql` -- users table DDL
- `hai-pham-store/types/next-auth.d.ts` -- extends Session/JWT types with id + membershipTier
- `hai-pham-store/lib/supabase.ts` -- server-side Supabase admin client
- `hai-pham-store/lib/auth.ts` -- NextAuth authOptions (credentials provider, jwt/session callbacks)
- `hai-pham-store/app/api/auth/[...nextauth]/route.ts` -- NextAuth handler
- `hai-pham-store/app/api/auth/register/route.ts` -- POST registration endpoint
- `hai-pham-store/components/AuthProvider.tsx` -- SessionProvider wrapper (client)
- `hai-pham-store/app/layout.tsx` -- wrap children with AuthProvider
- `hai-pham-store/components/Navbar.tsx` -- add user menu / login link based on session
- `hai-pham-store/app/auth/login/page.tsx` -- Login page (client, elegant form)
- `hai-pham-store/app/auth/register/page.tsx` -- Register page (client, elegant form)
- `hai-pham-store/app/account/page.tsx` -- Protected account dashboard (server component)
- `hai-pham-store/middleware.ts` -- protect /account/* routes, redirect to /auth/login

## Tasks & Acceptance

**Execution:**
- [x] `hai-pham-store/.env.local.example` -- document all required env vars -- onboarding
- [x] `hai-pham-store/supabase/schema.sql` -- users table with id, email, name, password_hash, membership_tier, points, created_at -- DB schema
- [x] `hai-pham-store/types/next-auth.d.ts` -- extend Session user with id and membershipTier -- type safety
- [x] `hai-pham-store/lib/supabase.ts` -- createClient with service role key -- server DB access
- [x] `hai-pham-store/lib/auth.ts` -- authOptions: credentials provider + jwt/session callbacks -- auth core
- [x] `hai-pham-store/app/api/auth/[...nextauth]/route.ts` -- export GET/POST NextAuth handler -- auth endpoints
- [x] `hai-pham-store/app/api/auth/register/route.ts` -- validate input, hash password, insert user, return 201 -- registration API
- [x] `hai-pham-store/components/AuthProvider.tsx` -- SessionProvider wrapper -- client session context
- [x] `hai-pham-store/app/layout.tsx` -- wrap with AuthProvider -- session available site-wide
- [x] `hai-pham-store/components/Navbar.tsx` -- user menu (name + logout) when signed in, Login link when not -- auth-aware nav
- [x] `hai-pham-store/app/auth/login/page.tsx` -- elegant login form, redirect to /account on success -- auth UI
- [x] `hai-pham-store/app/auth/register/page.tsx` -- register form, auto-login on success -- auth UI
- [x] `hai-pham-store/app/account/page.tsx` -- show name, email, tier badge, tier benefits, points -- dashboard
- [x] `hai-pham-store/middleware.ts` -- redirect unauthenticated /account/* to /auth/login -- route guard

**Acceptance Criteria:**
- Given a new user, when they register with valid credentials, then they are logged in and redirected to /account
- Given an existing user, when they log in with correct credentials, then session is established and /account shows their name and tier
- Given a wrong password, when login is attempted, then an error message is shown without redirect
- Given an unauthenticated user, when they visit /account, then they are redirected to /auth/login
- Given a logged-in user, when they click logout in the Navbar, then session is cleared and they return to /
- Given a logged-in user, when the Navbar renders, then their name and a logout option are visible

## Verification

**Commands:**
- `cd hai-pham-store && npm run build` -- expected: exit 0, no type errors
