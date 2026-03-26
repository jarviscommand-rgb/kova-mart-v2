# KovaMart Production PRD — Self-Critical Assessment
_Author: Atlas | Date: 2026-03-27_

---

## What Has Been Built

### Existing Pages (13 routes)
| Route | Status | Notes |
|-------|--------|-------|
| `/` (Home) | ✅ Working | Hero, stats, featured products, CTA |
| `/produk` | ✅ Working | Product listing with category filter + client-side search |
| `/produk/[id]` | ✅ Working | Product detail, installment calc, add to cart |
| `/keranjang` | 🟡 Partial | Cart page (need to verify) |
| `/checkout` | 🟡 Partial | Checkout with cooperative selection, creates orders |
| `/masuk` (Login) | ❌ Broken | No password verification, just email lookup |
| `/daftar` (Register) | ❌ Broken | Inserts directly to users table, no Supabase Auth |
| `/pesanan/[id]` | 🟡 Partial | Order detail (need to verify) |
| `/cara-kerja` | 🟡 Unknown | How it works page |
| `/koperasi` | 🟡 Unknown | Cooperatives page |
| `/dashboard` | 🟡 Unknown | User dashboard |
| `/admin` | ✅ Read-only | Stats and recent orders |
| `/admin/produk` | ❌ Read-only | Lists products but edit button does nothing |
| `/admin/pesanan` | ❌ Read-only | Lists orders but no status update |
| `/admin/pengguna` | 🟡 Unknown | User management |
| `/admin/koperasi` | 🟡 Unknown | Cooperative management |

### Existing Components (14 custom + ~25 shadcn/ui)
- Navbar, Footer, ProductCard, SkeletonCard, ImageWithFallback, StatusBadge, EmptyState
- Full set of shadcn/ui components

### Existing Infrastructure
- Supabase project (PostgreSQL + Auth)
- Supabase tables: products, users, orders, order_items, cooperatives
- Translation files (id.ts, en.ts) with ~297 lines each
- Zod validation schemas (login, register, product, order)
- Cart context (localStorage-backed)
- Auth context (localStorage-backed, NO real auth)

---

## What's NOT Working

### Critical (P0 — Blocks Demo)

1. **Auth is completely fake**
   - Login: Just looks up email in `users` table — no password check
   - Register: Inserts directly to `users` table — no Supabase Auth user created
   - Session: Stored in localStorage as raw JSON — trivially spoofable
   - No logout cleanup beyond clearing localStorage

2. **Admin panel is read-only**
   - Product list: Edit button does nothing (no onClick handler)
   - No "Add Product" button at all
   - No "Delete Product" functionality
   - Order list: View button does nothing
   - No order status update capability
   - No product form/dialog

3. **Error handling is absent**
   - Every `catch` block is `/* error silenced */` or `// silently fail`
   - No toast notifications for ANY user action
   - No error states shown to user
   - Failed API calls show no feedback

4. **Missing `error.tsx` and `not-found.tsx`**
   - No error boundary files anywhere
   - No custom 404 page
   - Broken routes show Next.js default error pages

5. **Hardcoded English in many places**
   - Admin page: "Customer", "Amount", "Date" not translated
   - Various strings bypass the translation system

### Important (P1 — Makes It Good)

6. **No loading states on admin pages** — data appears suddenly
7. **No form validation feedback** — forms don't show Zod errors
8. **Cart page not verified** — may have broken layout/functionality
9. **User dashboard may be empty/broken** — not inspected yet
10. **Search is client-side only** — fine for 10 products, but should look professional
11. **No image carousel** on product detail (thumbnails exist but only 1 image per product)
12. **No order tracking timeline** — pesanan/[id] may just show raw data
13. **Mobile layout untested** at 375px breakpoint
14. **No breadcrumbs** on inner pages
15. **Cooperative selection** in checkout has no map or visual indication of location
16. **No confirmation dialog** before placing order

### Nice-to-Have (P2 — Makes It Great)

17. Product reviews/ratings system
18. Wishlist functionality
19. WhatsApp integration for support
20. Push notification for order status
21. Admin analytics charts
22. Export data to CSV
23. Proper SEO metadata per page
24. Accessibility audit

---

## What Could Be Missing (Edge Cases, Security, Performance)

### Security Holes
- Service role key used on server — bypasses all RLS
- No CSRF protection
- No rate limiting on auth endpoints
- User data in localStorage is not encrypted
- Admin route has no server-side auth check — anyone can visit `/admin`

### Edge Cases Not Handled
- What if product is out of stock when order is placed? (race condition)
- What if user adds product, leaves site, product is deleted? (stale cart)
- What if Supabase is down? (no fallback/retry)
- Double-submit on checkout? (no debounce)
- Invalid UUID in URL params? (may crash)
- Empty cart checkout? (redirect exists but may flash)

### Performance Concerns
- All product data fetched client-side (should be Server Components)
- No pagination on product listing
- No pagination on admin tables
- No image lazy loading optimization beyond Next.js defaults
- Full translation file loaded on every page

---

## Prioritized Task List

### P0: Must Fix Before Demo (2-3 hours)

1. **Real Auth with Supabase** [90min]
   - Install `@supabase/ssr`
   - Create proper server/browser client utilities
   - Implement email/password signup via `supabase.auth.signUp()`
   - Implement login via `supabase.auth.signInWithPassword()`
   - Add middleware for session refresh
   - Protect admin routes with auth check
   - Update auth-context to use Supabase session

2. **Admin CRUD Operations** [60min]
   - Add product form dialog (add/edit)
   - Add product delete with confirmation
   - Add order status update dropdown
   - Wire up API routes for mutations

3. **Error Handling + Toast Notifications** [30min]
   - Add Sonner/toast to all user actions
   - Replace silent catches with user-visible errors
   - Add success toasts (added to cart, order placed, login success)

4. **Missing Page Files** [30min]
   - Add `error.tsx` at root and admin level
   - Add `not-found.tsx` at root
   - Add `loading.tsx` for key routes
   - Verify all nav links work

5. **Complete Translations** [30min]
   - Audit every page for hardcoded strings
   - Add missing translation keys
   - Ensure language toggle works everywhere

### P1: Polish (2-3 hours)

6. **Product Detail Improvements** [45min]
   - Multiple product images (add 3-4 images per product in seed)
   - Image carousel with thumbnail selection
   - Interactive installment calculator with slider

7. **Search Enhancement** [30min]
   - Add Supabase `textSearch` or `ilike` query
   - Search results page or dropdown

8. **Mobile Layout Pass** [45min]
   - Test every page at 375px
   - Fix any overflow/layout issues
   - Ensure touch targets are 44px+

9. **Order Flow Polish** [45min]
   - Order confirmation page with confetti/success animation
   - Order tracking timeline with status steps
   - Pickup code displayed prominently

10. **Loading Skeletons** [30min]
    - Add proper skeleton loaders to all data-fetching pages
    - Consistent loading patterns

11. **Form Validation UI** [30min]
    - Show Zod errors inline on forms
    - Highlight invalid fields
    - Indonesian error messages

### P2: Excellence (1 hour)

12. Admin dashboard charts (simple bar chart for orders over time)
13. Cooperative detail page with location info
14. User profile editing
15. Password reset flow
16. Order history on user dashboard
17. Related products on product detail

---

## Honest Assessment

### What will it take to make this genuinely production-ready?
The current build is a **solid scaffold** — good component choices, proper TypeScript, sensible data model. But it's a scaffold, not a product. The auth is fake, the admin doesn't write, errors are swallowed, and half the features are read-only.

### For a convincing demo (showing to a government official):
- **Must fix**: Auth, admin mutations, error handling, translations, mobile responsive
- **Should fix**: Order tracking, toast notifications, loading states
- **Can skip**: Real Midtrans integration, RLS policies, performance optimization

### Time estimate for convincing demo: 6-8 hours of focused coding
### Time estimate for actual production: 2-3 more weeks (auth hardening, RLS, testing, Midtrans, deployment, monitoring)

---

## The Plan

I'm going to use Claude Code to execute the coding in parallel streams:
1. **Stream 1**: Auth system overhaul (Supabase Auth)
2. **Stream 2**: Admin CRUD + API routes
3. **Stream 3**: Error handling, toasts, translations, polish
4. **Stream 4**: Mobile responsive + loading states + order flow
