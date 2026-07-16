## 6. DATABASE SCHEMA

**users** — id (UUID PK) · email (UNIQUE) · password_hash · full_name · phone · role (ENUM: landlord, property_manager, tenant) · preferred_language (default 'en') · email_verified (bool) · created_at · updated_at

**properties** — id PK · landlord_id FK→users · name · address_line1/2 · city · state · zip_code · currency (default 'USD') · is_archived · created_at — Index: landlord_id

**property_managers** — id PK · user_id FK→users · property_id FK→properties · invited_by FK→users · status (ENUM: pending, active, revoked) · created_at — Unique: (user_id, property_id)

**units** — id PK · property_id FK→properties · unit_number · bedrooms · bathrooms (DECIMAL) · square_feet · base_rent (DECIMAL) · status (ENUM: vacant, occupied, maintenance) · created_at — Index: property_id · Unique: (property_id, unit_number)

**unit_listings** (V2) — id PK · unit_id FK→units UNIQUE · description · is_published · published_at · created_at

**listing_photos** (V2) — id PK · unit_listing_id FK · photo_url · sort_order

**listing_leads** (V2) — id PK · unit_listing_id FK · name · email · phone · message · created_at — Index: unit_listing_id

**rental_applications** (V2) — id PK · unit_id FK→units · applicant_name/email/phone · employment_info · income (DECIMAL) · prior_address · references (JSONB) · status (ENUM: pending, approved, rejected) · reviewed_by FK→users nullable · created_at

**leases** — id PK · unit_id FK→units · tenant_id FK→users · start_date · end_date · rent_amount (DECIMAL, CHECK >0) · deposit_amount · rent_due_day (INT, CHECK 1–28) · late_fee_type (ENUM: none, flat, percent) · late_fee_amount nullable · grace_period_days (default 0) · status (ENUM: active, expired, terminated) · lease_document_url · created_at — Index: unit_id, tenant_id · Partial unique index: one active lease per unit_id

**lease_signatures** (V2) — id PK · lease_id FK · signer_id FK→users · signature_image_url · ip_address · signed_at — Index: lease_id

**payments** — id PK · lease_id FK · amount (DECIMAL) · payment_type (ENUM: rent, late_fee, deposit, other) · payment_method (ENUM: stripe_card, stripe_ach, cash, check, other) · status (ENUM: pending, completed, failed, refunded) · due_date · paid_date nullable · stripe_payment_intent_id nullable · recorded_by FK→users nullable · notes · created_at — Index: lease_id, status, due_date

**expenses** (V2) — id PK · property_id FK · category · amount · description · expense_date · recorded_by FK→users · created_at

**maintenance_requests** — id PK · unit_id FK→units · tenant_id FK→users · title · description · priority (ENUM: low, medium, high, urgent) · status (ENUM: open, in_progress, resolved, closed) · assigned_to FK→users nullable · vendor_id FK→vendors nullable · estimated_resolution_date nullable · created_at · resolved_at — Index: unit_id, status

**maintenance_photos** — id PK · maintenance_request_id FK · photo_url · uploaded_at

**maintenance_comments** — id PK · maintenance_request_id FK · author_id FK→users · comment · created_at

**vendors** (V2) — id PK · landlord_id FK→users · name · trade · phone · notes · created_at

**messages** (V2) — id PK · lease_id FK · sender_id FK→users · body · read_at nullable · created_at — Index: lease_id

**notifications** — id PK · user_id FK→users · type · payload (JSONB) · read_at nullable · created_at — Index: user_id, read_at

Rules: `ON DELETE RESTRICT` on financial/historical tables (payments, leases) so cascading deletes never silently wipe payment history. All FKs, status, and due_date fields indexed. RLS enabled per table — landlord isolation (own properties only) and tenant isolation (own lease/payments/maintenance only), verified via direct API calls not just UI.

## 7. API ROUTES

All routes require `Authorization: Bearer <token>` unless marked Public.

**Auth:** POST /auth/signup (Public) · POST /auth/login (Public) · POST /auth/logout · POST /auth/accept-invite (Public) · POST /auth/forgot-password (Public) · POST /auth/reset-password (Public) · GET /auth/me

**Properties:** GET /properties · POST /properties (Landlord) · GET /properties/:id · PATCH /properties/:id (Landlord) · DELETE /properties/:id (Landlord) · POST /properties/:id/invite-manager (Landlord) · POST /properties/:id/archive (Landlord)

**Units:** GET /properties/:propertyId/units · POST /properties/:propertyId/units (Landlord/PM) · GET /units/:id · PATCH /units/:id (Landlord/PM) · DELETE /units/:id (Landlord)

**Listings (V2):** POST /units/:unitId/listing (Landlord) · PATCH /listings/:id (Landlord) · POST /listings/:id/publish · POST /listings/:id/unpublish · GET /public/listings/:id (Public) · POST /public/listings/:id/leads (Public) · GET /listings/:id/leads (Landlord)

**Applications (V2):** POST /units/:unitId/application-link (Landlord) · GET /public/apply/:token (Public) · POST /public/apply/:token (Public) · GET /applications (Landlord) · PATCH /applications/:id/status (Landlord) · POST /applications/:id/convert-to-lease (Landlord)

**Leases:** GET /leases · POST /leases (Landlord/PM) · GET /leases/:id · PATCH /leases/:id (Landlord/PM) · POST /leases/:id/terminate (Landlord/PM) · POST /leases/:id/renew (Landlord/PM) · GET /leases/:id/document · POST /leases/:id/sign

**Payments:** GET /leases/:leaseId/payments · POST /leases/:leaseId/payments/manual (Landlord/PM) · POST /leases/:leaseId/payments/stripe-intent (Tenant) · POST /webhooks/stripe (Stripe signature) · GET /payments/summary (Landlord/PM) · POST /payments/:id/refund (Landlord)

**Expenses (V2):** GET /properties/:propertyId/expenses (Landlord) · POST /properties/:propertyId/expenses (Landlord) · DELETE /expenses/:id (Landlord)

**Maintenance:** GET /maintenance-requests · POST /maintenance-requests (Tenant) · GET /maintenance-requests/:id · PATCH /maintenance-requests/:id/status (Landlord/PM) · POST /maintenance-requests/:id/assign (Landlord) · POST /maintenance-requests/:id/photos · POST /maintenance-requests/:id/comments

**Vendors (V2):** GET /vendors (Landlord) · POST /vendors (Landlord) · PATCH /vendors/:id (Landlord) · DELETE /vendors/:id (Landlord)

**Messaging (V2):** GET /leases/:leaseId/messages · POST /leases/:leaseId/messages · PATCH /messages/:id/read

**Notifications:** GET /notifications · PATCH /notifications/:id/read · PATCH /notifications/read-all

**Dashboard:** GET /dashboard/landlord · GET /dashboard/tenant

## 8. ALL SCREENS

**Public:** `/` Landing — marketing entry, drives to signup/login. Responsive: nav collapses to hamburger on mobile. · `*` 404 — catch-all, "Go to Dashboard/Home" CTA. · 500 error boundary page — "Try Again" / "Go to Dashboard".

**Auth:** `/signup` Sign Up (landlord). `/login` Log In, role-based redirect. `/forgot-password` request reset link. `/reset-password?token=` set new password. `/verify-email` prompt to confirm email, resend with 60s cooldown. `/accept-invite?token=` tenant/PM activates account.

**Onboarding:** `/onboarding` 3-step wizard (Add Property → Add Unit → Invite Tenant), skippable.

**Landlord/PM app** (shared shell: sidebar desktop / drawer or bottom nav mobile): `/dashboard` portfolio overview (occupancy, income, tickets, expiring leases). `/properties` list, `/properties/new` & `/properties/:id/edit` form, `/properties/:id` detail (Units/Financials/Leads tabs). `/units/:id` detail (current lease, specs, history tabs). `/leases` list, `/leases/new` create, `/leases/:id` detail (terms, document, ledger) + Record Payment modal. `/payments` portfolio-wide ledger + CSV export. `/maintenance` queue, `/maintenance/:id` detail (status, comments, photos). `/tenants` directory, `/tenants/:id` detail. `/team` PM management (Landlord only). `/reports` financial summary (Landlord only). `/settings/account`, `/settings/notifications`. Notifications bell dropdown (`/notifications` full-page fallback on mobile).

**Tenant Portal** (mobile-first, bottom tab bar): `/portal` dashboard (balance, lease summary, open tickets). `/portal/lease` lease view + PDF download. `/portal/lease/sign` (V2) signature capture. `/portal/payments` history + receipts. `/portal/payments/pay` Stripe checkout. `/portal/maintenance` list, `/portal/maintenance/new` submit, `/portal/maintenance/:id` detail. `/portal/settings` profile + emergency contact.

**Messaging (V2):** `/messages`, `/portal/messages` inbox · `/messages/:leaseId` thread.

**Listings/Applications/Vendors (V2, Landlord + Public):** `/units/:unitId/listing` create/edit · `/listings/:id` public page + lead form (Public) · `/properties/:id/leads` review leads · `/apply/:token` public application form (Public) · `/applications`, `/applications/:id` review/approve/convert · `/vendors` contact directory.

Total: 47 screens (see NAVIGATION MAP in `_user_flows_and_screens.md` for full route tree).

## 9. COMPLETE FEATURE LIST SUMMARY

- **Auth & Account:** email/password signup+verification, login/logout, remember-me, invite-based accounts (tenant/PM) with resend/revoke, forgot/reset password, profile + notification-preference settings, account deactivation. (OAuth, 2FA, session mgmt, avatar upload, account deletion, email change deferred to V2.)
- **Properties/Units:** full CRUD, list with occupancy/income at a glance, detail pages, status tracking (vacant/occupied/maintenance), delete blocked if active leases exist. Public listings + lead capture deferred to V2.
- **Leases:** create/edit/terminate/renew, auto-generated lease PDF, expiration alerts (30/60 day), one-active-lease-per-unit enforcement, lease history per unit. E-signature capture and audit trail deferred to V2 (basic "acknowledgement signature," not certified legal e-sign).
- **Rent & Payments:** manual payment recording, Stripe card+ACH online payment, ledger/history, automatic monthly rent-charge generation, overdue flagging, automated configurable late fees (flat/percent + grace period, landlord can waive), payment receipts, CSV export. Partial payments, refunds, deposit tracking, accounting export, expense tracking deferred to V2.
- **Maintenance:** tenant submission with photos/priority, landlord/PM queue with filters, status lifecycle (open→in progress→resolved→closed), threaded comments, maintenance history per unit. Vendor assignment + estimated resolution date deferred to V2.
- **Vendor directory (V2):** lightweight private contact list, not a marketplace.
- **Tenant screening (V2):** self-declared application form (not FCRA-regulated), review dashboard, reference contact log, convert-to-lease.
- **UX:** empty states, skeleton loaders, error states, toasts, confirmation modals on destructive actions, filters/sorting, pagination, onboarding wizard, full responsive mobile web, accessibility (ARIA + keyboard nav). Dark mode, global search, i18n, multi-currency deferred to V2.
- **Notifications:** in-app bell/center, mark read/all-read, full suite of transactional emails (invite, payment confirmation/received, rent due/overdue, late fee applied, maintenance created/status-update, lease expiring). Real-time WebSocket delivery and per-category preferences deferred to V2.
- **Collaboration:** PM invite/scoped-access/revoke (server-enforced), maintenance comment threads. Direct 1:1 messaging, read receipts, activity log, @mentions deferred to V2.
- **Admin/Reporting:** landlord + PM dashboards, financial reports summary, tenant directory. Audit trail, applicant/vendor directories deferred to V2.
- **AI:** none, explicitly out of scope.
- **Performance/Technical:** DB indexing, rate limiting on auth/payment routes, CORS config, automated daily DB backups. Code splitting, optimistic UI, real-time sync, SEO for public listings deferred to V2.

## 10. DESIGN SYSTEM SUMMARY

**Colors (light mode primary tokens):**
- Primary `#022448` (sidebar, primary buttons, brand) · on-primary `#ffffff`
- Primary container `#1e3a5f` (hover/active states)
- Secondary `#2c6197` (links, secondary CTAs)
- Tertiary/success text `#4db95b` · success badge bg `#8dfa94`
- Error `#ba1a1a` · error container `#ffdad6`
- Background/surface `#f9f9ff` · on-surface `#191c22` · on-surface-variant `#43474e`
- Surface container lowest (cards/modals) `#ffffff` · outline-variant (borders) `#c4c6cf`

**Custom hex overrides:** brand-navy `#1E3A5F` · brand-navy-light `#EBF1F8` (info banners) · gray-bg-alt `#F7F8FA` · error-red `#D64545` · success-green `#2F9E44` · warning-amber `#E8A33D` · warning-orange `#f97316` (high priority chip) · info-blue-accent `#3B6EA5` (focus rings)

**Dark mode:** activated via `class="dark"` on `<html>`; Material-3 tonal inversion (primary becomes `#adc8f5`, background `#12141a`, surface-container-lowest `#0d0e13`); 200ms transition on all color properties.

**Typography:** Inter (400/500/600/700/800/900) + Material Symbols Outlined for icons. Scale: display-lg 48px/700, headline-lg 32px/700 (H1 desktop, 24px mobile), headline-md 24px/700 (H2), headline-sm 20px/700 (H3/card titles), body-md 16px/400 (default), body-sm 14px/400, label-md 14px/600 (buttons/labels), label-sm 12px/600 (badges/captions).

**Spacing:** 4px base unit. Scale: 4/8/16/24/48/112px. Card padding 24px (16px mobile), section gaps 32–112px, form field gaps 16px.

**Border radius:** 4px chips/tags · 8px buttons/inputs/cards · 12px modals/large cards · 9999px pills/avatars/badges.

**Shadows:** card `0 1px 3px rgba(0,0,0,0.08)` · modal `0 10px 25px rgba(0,0,0,0.15)` — kept subtle for a data-dense app.

**Breakpoints:** sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.

**Mobile nav:** off-canvas drawer (landlord/PM, translateX slide, 300ms) with backdrop blur; fixed bottom tab bar (tenant portal, 64px, 5 icons max).

**Key component styles:** buttons 44–48px height, 8px radius, primary/secondary/ghost/destructive variants, `active:scale-95`–`0.98` press feedback; inputs 44–48px height, 8px radius, focus ring `box-shadow: 0 0 0 2px rgba(59,110,165,0.15–0.2)`; tables collapse to stacked `data-label` cards below 768px; tabs become horizontal scroll-pills on mobile (no visible scrollbar); modals become full-bleed bottom sheets below 640px.

**Icons:** Material Symbols Outlined, 1.5-equivalent stroke weight (FILL 0 default, FILL 1 active), 24px nav, 18–20px inline, 14–16px badges.

**Animation:** 150–200ms ease-out standard transitions, spring easing `cubic-bezier(0.175,0.885,0.32,1.275)` for success check-mark pop-ins, skeleton loaders preferred over spinners.

**AI component styles:** N/A — no AI features.

## 11. DESIGN REFERENCE INSTRUCTIONS

Designs stored in:
- `_designs/screens/` — desktop PNG screenshots
- `_designs/html_exports/` — desktop HTML/CSS per screen
- `_designs/ALL_SCREENS_HTML.md` — all screens combined
- `_designs/DESIGN_SYSTEM.md` — full design + responsive + AI component guide

INSTRUCTION FOR AI when building any frontend screen or component:
1. Ask me to paste that screen's section from ALL_SCREENS_HTML.md
2. Also reference `_user_flows_and_screens.md` for that screen's content requirements
3. Build desktop layout first — match the Stitch design exactly
4. Implement tablet (768px) then mobile (375px) responsive in the same file
5. Follow DESIGN_SYSTEM.md for all styling — never invent styles
6. Use AI component patterns from DESIGN_SYSTEM.md for any AI UI (N/A for this project — no AI features)
7. Screen is NOT done until tested at 375px / 768px / 1280px
8. All interactive elements: min 44×44px touch target on mobile

## 12. IMPLEMENTATION PHASES

- **Phase 0 — Environment & Prerequisites:** Install tooling, create all accounts (GitHub, Supabase, Stripe, Resend, Vercel, Railway, Sentry), set up env templates and CLIs.
- **Phase 1 — Project Init & Configuration:** Scaffold frontend/backend, configure Tailwind/shadcn/Prisma/dark-mode infra, folder structure, CORS, Zod.
- **Phase 2 — Database Setup & Schema:** Write full Prisma schema (MVP + V2 tables), run migrations, seed data, enable and test RLS.
- **Phase 3 — Authentication System:** Supabase Auth wiring, signup/login/logout/me, invite system, password reset, email verification, auth middleware, frontend AuthContext/ProtectedRoute.
- **Phase 4 — Backend API & Server Logic:** All REST endpoints — properties, units, leases, rent/late-fee jobs, payments, Stripe webhook, maintenance, notifications, dashboards, reports, PDF generation, rate limiting, V2 routes.
- **Phase 5 — Frontend Foundation:** Route tree, app shells (landlord + tenant), shared UI primitives, dark mode, error pages, toast system, React Query config, API client, responsive hooks.
- **Phase 6 — Animation & Motion Setup:** Framer Motion variants, AnimatedModal, PageTransition, micro-interactions, toast animation.
- **Phase 7 — Frontend Page by Page:** Build all 47 screens, desktop then responsive pass, per screen.
- **Phase 8 — AI Feature Integration:** Skipped, out of scope.
- **Phase 9 — Connect Frontend to Backend:** Typed API clients, React Query hooks, wire all mutations/forms, Stripe Elements, uploads, dashboard data, end-to-end smoke test.
- **Phase 10 — Third-Party Integrations:** Stripe key switching/ACH, all Resend email templates, domain verification, Supabase Storage hardening, Supabase Realtime (V2) + polling fallback.
- **Phase 11 — SaaS Payments & Billing:** Skipped, not a SaaS billing product.
- **Phase 12 — Error Handling, Loading States, Edge Cases:** Empty states, skeletons, inline validation, confirmation modals, toast feedback everywhere, Stripe decline handling, expired-token handling, global 401/403 handling, ErrorBoundary, offline handling.
- **Phase 13 — Full Responsiveness Audit:** Cross-screen consistency audit of sidebar/table/tab/modal responsive behaviors, touch targets, cross-browser, dark-mode contrast.
- **Phase 14 — Performance Optimization:** Code splitting, lazy image loading, React Query cache tuning, DB index audit, pagination, Lighthouse pass, bundle analysis, connection pooling.
- **Phase 15 — Testing & Bug Fixing:** Unit tests (rent/late-fee logic), integration tests (auth/leases/payments), RLS tests, manual QA journeys (landlord, tenant, PM, V2), bug triage/fix/regression.
- **Phase 16 — Deployment:** Vercel + Railway setup, env vars, production migrations, Stripe webhook + live keys, custom domain, production smoke test, automated backups.
- **Phase 17 — Post-Launch:** Sentry install, uptime monitoring, basic analytics, feedback channel, weekly error review, V2 rollout planning.

## 13. CURRENT PROGRESS

Last updated: 2026-07-15

Completed subtasks: None yet. Starting from subtask 1.1.1.

Current subtask:
  ID: 0.1.1
  Title: Install Node.js LTS and Git
  Goal: Install Node 20.x LTS and Git on dev machine, verify with `node -v` and `git --version`
  Files involved: none

Next subtask:
  ID: 0.1.2
  Title: Install package manager (pnpm)

## 14. ACTIVE CODEBASE

No code yet — starting fresh.

## 15. SESSION LOG

- 2026-07-15: Planning complete. Project definition, full feature list, user flows/screen docs, design system, implementation plan, and granular subtask checklist all finalized. Ready to start Phase 0.

## 16. KNOWN ISSUES AND OPEN QUESTIONS

- **In-app e-signature vs. simple checkbox:** the drawn-signature (canvas) approach adds real UI/build effort vs. a simpler "I agree" checkbox + timestamp + IP log. Decide fidelity before building Phase 7.31 / lease-signature flow.
- **Tenant screening self-service form:** no real background check is performed — confirm the in-app disclaimer is strong enough to avoid landlords over-trusting self-reported data.
- **Multi-language (i18n) scope:** full i18n infra is a real time investment; consider English+Spanish only vs. deferring further.
- **WebSocket real-time layer:** meaningfully increases backend complexity (connection handling, reconnection, scaling) — strong candidate to defer past MVP even though listed as V2.
- **Public listing pages / lead capture:** expands the app's identity toward "marketing tool" — confirm this scope expansion is still wanted.
- **Vendor directory:** kept deliberately lightweight (private contact list, not a marketplace) — confirm this matches intent.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━