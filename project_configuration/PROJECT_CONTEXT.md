━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚡

# PROJECT CONTEXT

# Paste this at the start of every new Claude chat along with

# \_subtasks_checklist.md and the SESSION START PROMPT.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## 1. WHAT WE ARE BUILDING

App Name: **Keystead** ("keeping" + "homestead")

Project Type: FULL STACK (decoupled React SPA + Node/Express REST API — not SaaS, not native mobile)

Has AI Features: NO — explicitly out of scope for this project.

Description: Keystead is a web-based property management platform for independent landlords and small property management operations (1–50 units). It centralizes properties, units, leases, rent collection, maintenance, tenant applications, vendor contacts, and tenant communication in one tool. Tenants get a self-service portal to pay rent, track leases, submit maintenance requests, and message their landlord; prospective tenants can view public listings and apply. Property managers get delegated, server-enforced, scoped access to specific properties.

MVP Definition:

- [ ] Landlord can register, create properties/units, and invite tenants
- [ ] Tenant can accept invite, view lease, pay rent (Stripe), see payment history
- [ ] Landlord can record manual payments; automated monthly rent charges generate correctly
- [ ] Late fees auto-apply after a configurable grace period
- [ ] Tenant can submit maintenance requests with photos; landlord updates status; both can comment
- [ ] Lease PDF auto-generates from entered data and is downloadable
- [ ] Landlord dashboard shows occupancy, income vs. expected, open tickets, expiring leases
- [ ] Property Manager role has correctly scoped, server-enforced access
- [ ] Fully responsive on mobile (tenant portal is mobile-first)
- [ ] Core in-app + email notifications fire correctly for all key events

Explicit scope boundaries:

- In MVP: core property/unit/lease/payment/maintenance workflows, auto rent charges, late fees, in-app + email notifications, responsive web.
- Deferred to V2: e-signature capture, tenant applications/screening (self-reported, not FCRA), public listings + lead capture, vendor contact directory, direct messaging, WebSocket real-time layer, i18n (English + Spanish), multi-currency display, accounting-ready export, expense tracking, dark mode.
- Explicitly excluded (not just deferred): native mobile apps, SaaS billing/subscriptions, certified legal e-signature (DocuSign-equivalent), real paid credit/background checks, live FX conversion.

## 2. TECH STACK

| Layer            | Technology                                      | Why Chosen                                                                                                          |
| ---------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Frontend         | React (Vite) + TypeScript                       | Shared components across landlord/tenant/public views; TS catches role/permission bugs at compile time              |
| CSS              | Tailwind CSS v4                                 | Fast, consistent dashboard styling with design-token discipline; CSS-first config via @theme, no config file        |
| Components       | shadcn/ui (Base UI, Vega preset — Lucide/Inter) | Accessible, owned/customizable (tables, dialogs, forms)                                                             |
| Animation        | Framer Motion (sparing use)                     | Subtle modal/status/drawer transitions                                                                              |
| Icons            | lucide-react                                    | Consistent icon set                                                                                                 |
| Routing          | React Router                                    | Client-side routing across public/landlord/tenant/public-listing route trees                                        |
| Data fetching    | TanStack Query (React Query)                    | Caching, mutations, optimistic updates                                                                              |
| Backend          | Node.js + Express + TypeScript                  | Shared types with frontend, JSON REST API fit                                                                       |
| Validation       | Zod                                             | Request validation (Express has none built-in)                                                                      |
| Database         | PostgreSQL (Supabase)                           | Fundamentally relational domain (properties→units→leases→tenants→payments)                                          |
| ORM              | Prisma 7 (driver adapter: @prisma/adapter-pg)   | Type-safe queries, versioned migrations; Prisma 7 defaults to the pg driver-adapter pattern over the classic client |
| Auth             | Supabase Auth                                   | Email/password + invite flows + Row-Level Security tied to Postgres                                                 |
| Real-Time        | Supabase Realtime (V2)                          | Live notifications/messaging/maintenance comments via Postgres change subscriptions, polling fallback               |
| File Storage     | Supabase Storage                                | Lease PDFs, maintenance photos, signature captures; private buckets, signed URLs                                    |
| Email            | Resend                                          | Transactional email (invites, receipts, reminders)                                                                  |
| Payments         | Stripe (Payment Intents)                        | Card + ACH rent payments                                                                                            |
| E-Signature (V2) | signature_pad (OSS) + pdf-lib                   | Free, self-built acknowledgment signature capture stamped onto PDF                                                  |
| PDF Generation   | pdf-lib (fallback Puppeteer)                    | Fills lease templates/stamps signatures/receipts                                                                    |
| i18n (V2)        | react-i18next                                   | English + Spanish translation files                                                                                 |
| Deployment (FE)  | Vercel                                          | Zero-config static/edge hosting                                                                                     |
| Deployment (BE)  | Railway                                         | Simple Node+Postgres hosting                                                                                        |
| Error tracking   | Sentry                                          | Frontend + backend error capture                                                                                    |

AI Provider: N/A — no AI features in scope.

## 3. RESPONSIVENESS STRATEGY

Approach: Mobile-first for tenant portal and public listing pages; landlord/PM dashboard is responsive but data-density-first on desktop.

Breakpoints: sm 640px / md 768px / lg 1024px / xl 1280px / 2xl 1536px

Mobile navigation:

- Landlord/PM app: sidebar collapses to an off-canvas drawer (slide-in from left, 300ms cubic-bezier(0.4,0,0.2,1), triggered by hamburger icon) on screens ≤1024px; bottom icon-only nav bar alternative on mobile (Dashboard, Properties, Payments, Maintenance, More).
- Tenant portal: fixed bottom tab bar (Home, Lease, Payments, Maintenance, More), 64px height, mobile-first; simplified top nav on desktop.

Key layout shifts per screen type:

- Stat card rows: grid-cols-4 (desktop) → 2×2 grid (tablet) → stacked 1-col (mobile)
- Data tables: full `<table>` (desktop) → horizontal-scroll table (tablet) → stacked cards with `data-label` pseudo-headers (mobile, <768px)
- Tabs: horizontal tab bar (desktop) → horizontal scrollable pill selector (mobile), no visible scrollbar
- Modals: centered dialog max-width 480–640px (desktop/tablet) → full-width bottom sheet, rounded top corners only (mobile ≤640px)
- Two-column detail layouts (Lease Detail, Property Detail, Unit Detail): collapse to single column, primary content first, sidebar/meta content below
- Forms (Create Lease, Add Property, Onboarding): single column at all breakpoints; sticky submit button becomes full-width bottom bar on mobile

Touch target minimum: 44×44px (all icon buttons, nav items, checkboxes, table row actions), 8px minimum gutter between adjacent interactive elements.

## 4. AI INTEGRATION OVERVIEW

Skipped — no AI features in scope per project spec.

## 5. PROJECT FOLDER STRUCTURE

/keystead (monorepo)
├── /frontend # React + Vite + TS SPA
│ ├── /src
│ │ ├── components/
│ │ │ ├── ui/ # shadcn (Base UI/Vega) Button, Input, Dialog, Select + Modal, Toast, Badge, Card, Table, Skeleton, ThemeToggle, AnimatedModal
│ │ │ ├── layout/ # SideNavBar, TopNavBar, TenantBottomTabBar, TenantTopNav, PageTransition, NotificationsPanel
│ │ │ ├── modals/ # RecordPaymentModal, InviteManagerModal, AddVendorModal
│ │ │ └── onboarding/ # StepProperty, StepUnit, StepInvite
│ │ ├── pages/ # One file per screen (Landing, Login, Signup, LandlordDashboard, PropertyDetail, LeaseDetail, TenantDashboard, MakePayment, etc.)
│ │ ├── layouts/ # LandlordLayout, TenantLayout
│ │ ├── routes/ # publicRoutes, landlordRoutes, tenantRoutes
│ │ ├── hooks/
│ │ │ ├── queries/ # useProperties, useUnits, useLeases, usePayments, useMaintenanceRequests
│ │ │ ├── useAuth.ts, useTheme.ts, useMediaQuery.ts
│ │ │ └── useRealtimeNotifications.ts, useRealtimeComments.ts (V2)
│ │ ├── contexts/ # AuthContext, theme-context.ts + ThemeContext.tsx, ToastContext
│ │ ├── lib/
│ │ │ ├── api/ # properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, auth.ts, reports.ts, uploads.ts
│ │ │ ├── validation/ # authSchemas.ts, propertySchemas.ts, leaseSchemas.ts (Zod, mirrors backend)
│ │ │ ├── apiClient.ts, queryClient.ts, motionVariants.ts, supabase.ts
│ │ └── styles/ # index.css (Tailwind v4 @theme + design tokens)
│ ├── vite.config.ts
│ └── .env.example
├── /backend # Node + Express + TS REST API
│ ├── /src
│ │ ├── routes/ # auth.ts, properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, tenants.ts, team.ts, webhooks.ts, uploads.ts, listings.ts (V2), applications.ts (V2), vendors.ts (V2), messages.ts (V2)
│ │ ├── controllers/ # one per route file above
│ │ ├── services/ # leaseService.ts, stripeService.ts, storageService.ts, pdfService.ts, notificationService.ts
│ │ ├── middleware/ # requireAuth.ts, requireRole.ts, requirePropertyAccess.ts, validate.ts, rateLimit.ts, errorHandler.ts
│ │ ├── jobs/ # generateRentCharges.ts, applyLateFees.ts, scheduler.ts
│ │ ├── emails/templates/ # tenantInvite, paymentReceipt, paymentReceivedLandlord, rentDueReminder, rentOverdueAlert, lateFeeApplied, newMaintenanceRequest, maintenanceStatusUpdate, leaseExpiringSoon
│ │ ├── lib/ # supabase.ts, prisma.ts (PrismaClient + @prisma/adapter-pg)
│ │ ├── generated/prisma/ # Prisma 7 generated client output (gitignored)
│ │ └── index.ts
│ ├── prisma/
│ │ ├── schema.prisma
│ │ ├── prisma.config.ts
│ │ ├── seed.ts
│ │ ├── rls_policies.sql
│ │ └── migrations/
│ └── .env.example
├── /shared # Shared TS types (User, Property, Unit, Lease, Payment, MaintenanceRequest, Notification, etc.)
└── /docs # QA logs, roadmap, smoke test notes

## 6. DATABASE SCHEMA

**users** — id (UUID PK) · email (UNIQUE) · password_hash · full_name · phone · role (ENUM: landlord, property_manager, tenant) · preferred_language (default 'en') · email_verified (bool) · created_at · updated_at

**properties** — id PK · landlord_id FK→users · name · address_line1/2 · city · state · zip_code · currency (default 'USD') · is_archived · created_at — Index: landlord_id

**property_managers** — id PK · user_id FK→users · property_id FK→properties · invited_by FK→users · status (ENUM: pending, active, revoked) · created_at — Unique: (user_id, property_id)

**units** — id PK · property_id FK→properties · unit_number · bedrooms · bathrooms (DECIMAL) · square_feet · base_rent (DECIMAL) · status (ENUM: vacant, occupied, maintenance) · created_at — Index: property_id · Unique: (property_id, unit_number)

**unit_listings** (V2) — id PK · unit_id FK→units UNIQUE · description · is_published · published_at · created_at

**listing_photos** (V2) — id PK · unit_listing_id FK · photo_url · sort_order

**listing_leads** (V2) — id PK · unit_listing_id FK · name · email · phone · message · created_at — Index: unit_listing_id

**rental_applications** (V2) — id PK · unit_id FK→units · applicant_name/email/phone · employment_info · income (DECIMAL) · prior_address · references (JSONB) · status (ENUM: pending, approved, rejected) · reviewed_by FK→users nullable · created_at

**leases** — id PK · unit_id FK→units · tenant_id FK→users · start_date · end_date · rent_amount (DECIMAL, CHECK >0) · deposit_amount · rent_due_day (INT, CHECK 1–28) · late_fee_type (ENUM: none, flat, percent) · late_fee_amount nullable · grace_period_days (default 0) · status (ENUM: active, expired, terminated) · lease_document_url · created_at — Index: unit_id, tenant_id · Partial unique index: one active lease per unit_id (NOTE: not expressible in Prisma DSL — added as raw SQL in the 2.10.1 migration, not in schema.prisma)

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

**Schema status as of 2.9.1: all 18 MVP+V2 models written and validated in `schema.prisma` (see Section 14). Not yet migrated to the actual Supabase DB — that's 2.10.1, next.**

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

**Dark mode:** activated via `class="dark"` on `<html>`; implemented in Tailwind v4 via `@custom-variant dark (&:where(.dark, .dark *));` in index.css (v4 has no `darkMode` config option). Material-3 tonal inversion (primary becomes `#adc8f5`, background `#12141a`, surface-container-lowest `#0d0e13`); 200ms transition on all color properties.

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

Last updated: 2026-07-25

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1, 0.10.1, 1.1.1, 1.2.1, 1.3.1, 1.4.1, 1.5.1, 1.5.2, 1.6.1, 1.7.1, 1.8.1, 1.9.1, 1.9.2, 1.10.1, 1.10.2, 1.11.1, 1.11.2, 1.12.1, 1.13.1, 1.14.1, 2.1.1, 2.2.1, 2.2.2, 2.3.1, 2.4.1, 2.5.1, 2.6.1, 2.7.1, 2.8.1, 2.8.2, 2.8.3, 2.8.4, 2.9.1

Current subtask:
ID: 2.10.1
Title: Run initial migration
Goal: Run `npx prisma migrate dev --name init` against the real Supabase DB; hand-add the partial unique index (one active lease per unit, `WHERE status = 'ACTIVE'`) to the generated migration SQL since Prisma DSL can't express it natively
Files involved: /backend/prisma/migrations/\*
Note: confirm connectivity here doubles as the deferred sanity check on the 1.9.2 DATABASE_URL connection (see Known Issues).

Next subtask:
ID: 2.11.1
Title: (per checklist — seed data / RLS setup, confirm exact ID from \_subtasks_checklist.md at next session start)

## 14. ACTIVE CODEBASE

**/backend/package.json** — Express + TS backend with dev/build/start/lint scripts, cors/dotenv/express deps, ESLint/Prettier/ts-node-dev devDeps, prisma + @prisma/client, @prisma/adapter-pg + pg (+ @types/pg dev dep), zod (added 1.13.1).

**/backend/tsconfig.json** — strict TS config targeting ES2020, module `commonjs`, `moduleResolution: "node"` (classic resolver — `"bundler"` was tried and rejected since it requires ESM-style `module`, which would break `ts-node-dev`/CommonJS execution), `rootDir: ".."` (required once `../shared` is included, to give TS an explicit common source root), `@shared/*` path alias to `/shared`. No `baseUrl`, no `ignoreDeprecations` (both dropped — version-fragile across TS/Prisma tooling; the classic `moduleResolution: "node"` deprecation warning is left as harmless noise rather than chasing a hard-pinned suppression value that kept getting rejected).

**/backend/.eslintrc.cjs** — ESLint config for TS backend, extends recommended + prettier.

**/backend/.prettierrc** — `{ semi: true, singleQuote: false, trailingComma: "all", printWidth: 90, tabWidth: 2 }`

**/backend/src/index.ts** — Express app with CORS (`origin: ["http://localhost:5173"]`, `credentials: true`), JSON body parsing, `/health` route, listens on `process.env.PORT || 4000`. Had a temporary `/_test-validate` route (1.13.1 smoke test for Zod middleware) — should be removed once confirmed working.

**/backend/src/middleware/validate.ts** — Generic Zod `validate(schema)` middleware; returns 400 with field-level error details on failed parse. Includes a throwaway `sampleTestSchema` for the 1.13.1 smoke test — safe to delete once real route schemas exist in Phase 3+.

**/backend/src/lib/prisma.ts** — Prisma 7 driver-adapter pattern: `import { PrismaClient } from "../generated/prisma/client"; import { PrismaPg } from "@prisma/adapter-pg";` — instantiates `PrismaPg` with `connectionString: process.env.DATABASE_URL`, passes as `adapter` to `new PrismaClient({ adapter })`. This is Prisma 7's new default (not the classic bare `new PrismaClient()`) — noted in Known Issues so future sessions don't reintroduce the old pattern.

**/backend/src/generated/prisma/** — Prisma 7 generated client output (`generator client { output = "../src/generated/prisma" }` in schema.prisma, replacing the pre-7.x default of generating into `node_modules/@prisma/client`). Gitignored via `src/generated/` in `backend/.gitignore` — build artifact, not source.

**/backend/prisma/schema.prisma** — Full MVP+V2 schema, all 18 models written and passing `prisma validate`/`prisma format`: User, Property, PropertyManager, Unit, Lease, Payment, MaintenanceRequest, MaintenancePhoto, MaintenanceComment, Notification, UnitListing, ListingPhoto, ListingLead, RentalApplication, LeaseSignature, Vendor, Message, Expense. Indexes and `onDelete: Restrict` rules applied per Section 6. **Not yet migrated to the live DB** — that's 2.10.1, next. The "one active lease per unit" partial unique index is flagged as a manual raw-SQL addition needed in that migration (unsupported in Prisma schema DSL).

**/backend/.env** — `DATABASE_URL` set to the real Supabase Postgres connection string (completed in 1.9.2). Gitignored — never committed.

**/backend/src/routes/, /controllers/, /services/** — empty scaffold folders with `.gitkeep` (1.11.2), ready for Phase 3+.

**/frontend** — Vite + React + TS scaffold via `npm create vite@latest -- --template react-ts`.

**/frontend/.eslintrc.cjs** — ESLint config for TS+React frontend (adds react-hooks plugin), extends recommended + prettier.

**/frontend/.prettierrc** — same formatting rules as backend.

**/frontend/vite.config.ts** — Vite config with `@vitejs/plugin-react` and `@tailwindcss/vite` plugin (Tailwind v4's Vite-native integration — no PostCSS config needed), plus `@` alias → `./src` and `@shared` alias → `/shared`.

**/frontend/src/index.css** — Tailwind v4 CSS-first setup: `@import "tailwindcss";` followed by an `@theme` block defining the full Keystead design-token palette, Inter font family, custom spacing/radius/shadow scales. Dark mode via `@custom-variant dark (&:where(.dark, .dark *));`. No `tailwind.config.js`/`postcss.config.js` — v4 is fully CSS-config-driven.

**/frontend/tsconfig.json** — strict TS config with `@/*` alias → `./src` and `@shared/*` alias → `/shared`; `types: ["vite/client"]` explicit. No `baseUrl`, no project `references`.

**/frontend/components.json** — generated by `npx shadcn@latest init`; library: Base UI, preset: Vega (Lucide icons / Inter font).

**/frontend/src/components/ui/** — shadcn/ui Button, Input, Dialog, Select (Base UI primitives, not Radix).

**/frontend/src/contexts/theme-context.ts** — `ThemeContext` (React context object) + `Theme`/`ThemeContextValue` types only — split out from the provider file per React Fast Refresh's "only export components" rule.

**/frontend/src/contexts/ThemeContext.tsx** — `ThemeProvider` component only (imports context from `theme-context.ts`). Reads initial theme from localStorage (`keystead-theme` key) falling back to `prefers-color-scheme`; syncs `dark` class on `<html>` and persists to localStorage on every change via `toggleTheme`/`setTheme`.

**/frontend/src/hooks/useTheme.ts** — `useTheme()` hook consuming `ThemeContext` from `theme-context.ts`; throws if used outside `ThemeProvider`.

**/frontend/src/App.tsx** — currently a minimal `ThemeProvider`-wrapped test button showing live theme state — placeholder until Phase 5 builds the real route tree/app shell.

**/frontend/src/{components,pages,hooks,lib,layouts,styles}/** — empty scaffold folders with `.gitkeep` where still empty (1.11.1); `hooks/`, `contexts/` already have real files.

**/shared/types/index.ts** — Full shared domain types: `User`, `UserRole`, `Property`, `Unit`, `UnitStatus`, `Lease`, `LeaseStatus`, `LateFeeType`, `Payment`, `PaymentType`, `PaymentMethod`, `PaymentStatus`, `MaintenanceRequest`, `MaintenancePriority`, `MaintenanceStatus`, `Notification` — imported via `@shared/*` from both frontend and backend.

**Libraries installed but not yet wired into app structure (Phase 5/6 will wire these into providers):** framer-motion, lucide-react, react-router-dom, @tanstack/react-query.

**Verification status:** `npx tsc --noEmit` passes cleanly with zero errors in both `/frontend` and `/backend`. `npx prisma validate` and `npx prisma format` pass cleanly on the full 18-model schema.

## 15. SESSION LOG

- 2026-07-15: Planning complete. Project definition, full feature list, user flows/screen docs, design system, implementation plan, and granular subtask checklist all finalized. Ready to start Phase 0.
- 2026-07-15: Phase 0 complete — Node/Git/pnpm verified, VS Code extensions installed, GitHub repo created with /frontend and /backend, Supabase/Stripe/Resend/Vercel/Railway/Sentry accounts created, env templates written, Supabase/Vercel/Railway CLIs installed. Ready to start Phase 1 (project scaffolding).
- 2026-07-16: Hit a GitHub push-protection block — a real Stripe test secret key had been committed into `backend/.env.example`. Resolved by rotating the Stripe test key and resetting git history via an orphan branch + force push, plus adding a proper `.gitignore` for `.env`/`node_modules`. Repo is now clean.
- 2026-07-16: Phase 1 subtasks 1.1.1–1.9.1 complete — backend (Express+TS) and frontend (Vite+React+TS) scaffolded, ESLint/Prettier configured on both, shadcn/ui base components installed, framer-motion/lucide-react/react-router-dom/react-query installed, `/shared/types` created with all core domain types wired via `@shared/*` path alias, Prisma initialized (schema.prisma generated, not yet populated).
- 2026-07-16: Corrected 1.5.1/1.5.2 — initial instructions were written for Tailwind v3. Rewrote for Tailwind v4: installed `tailwindcss` + `@tailwindcss/vite`, added the Vite plugin directly in `vite.config.ts`, moved all design tokens into `index.css` via `@theme`. Dark mode now uses `@custom-variant dark` instead of the old `darkMode: 'class'` config option.
- 2026-07-16: `npx shadcn@latest init` failed on import-alias validation — added `@/*` alias to `tsconfig.json`/`vite.config.ts` alongside `@shared/*`. Re-ran init successfully with Base UI + Vega preset (Lucide/Inter). Installed button/input/dialog/select components.
- 2026-07-16 to 2026-07-25: Chased a series of `tsc --noEmit` errors across both `/frontend` and `/backend` tsconfigs — `rootDir` conflicts, `baseUrl` deprecation/`ignoreDeprecations` fragility, broken `references`, missing `vite/client` types. Final fix: dropped `baseUrl`/`references` entirely from both configs, added `types: ["vite/client"]` to frontend. Confirmed `tsc --noEmit` passes cleanly in both.
- 2026-07-25: Completed 1.9.2 — Prisma connected to Supabase via `DATABASE_URL`. Phase 1 subtasks 1.1.1–1.9.2 all complete.
- 2026-07-25: Completed 1.10.1/1.10.2 — verified `@custom-variant dark` end-to-end with a manual toggle, then built the real `ThemeProvider`/`useTheme` hook with localStorage persistence. Hit a React Fast Refresh warning ("only export components") because the context object and provider component lived in the same file — fixed by splitting `ThemeContext` into `contexts/theme-context.ts` (context + types only) and `contexts/ThemeContext.tsx` (provider component only), updating `useTheme.ts` and `App.tsx` imports accordingly.
- 2026-07-25: Completed 1.11.1/1.11.2 (frontend + backend folder scaffolding) and 1.12.1 (CORS) — flagged that `mkdir -p`/multi-arg `touch` don't work in Windows PowerShell as-is; user is on PowerShell, not bash, so folder-creation commands need `New-Item -ItemType Directory -Force -Path a, b, c` / `New-Item -ItemType File -Force -Path a, b, c` syntax going forward instead of Unix-style `mkdir -p`/`touch` chains.
- 2026-07-25: Completed 1.13.1 (Zod validation middleware + smoke test) and 1.14.1 (Phase 1 commit/push).
- 2026-07-25: Completed 2.1.1–2.2.2 (User, Property, PropertyManager models). While wiring `backend/src/lib/prisma.ts`, discovered Prisma 7 changed defaults significantly from what earlier instructions assumed:
  1. Generated client now outputs to a custom path (`src/generated/prisma`) instead of `node_modules/@prisma/client` by default — `import { PrismaClient } from "@prisma/client"` failed with "no exported member," fixed by importing from `"../generated/prisma/client"` instead.
  2. That generated client's `package.json` uses an `exports` map, which classic `moduleResolution: "node"` can't read — surfaced as `TS2307: Cannot find module`. Tried `"bundler"` resolution to fix it, but that requires `module` set to `"preserve"`/`"es2015"`+ (`TS5095`), which would break the CommonJS backend — reverted, and pointed the import directly at the concrete generated file (`../generated/prisma/client`) to sidestep the `exports` map entirely rather than changing the module system.
  3. Prisma 7 also defaults to the **driver-adapter pattern** (`@prisma/adapter-pg` + `PrismaPg`) rather than a bare `new PrismaClient()` — the scaffolded `prisma.ts` had both patterns pasted together, causing a "Cannot redeclare block-scoped variable 'prisma'" error; resolved by keeping only the adapter-pattern version and installing `@prisma/adapter-pg` + `pg` + `@types/pg`.
  4. Also re-hit the `rootDir`/`ignoreDeprecations` tsconfig fragility from earlier (Section 16) while chasing these — settled on `rootDir: ".."` (explicit) + `moduleResolution: "node"` with no `ignoreDeprecations` pin, treating the resulting deprecation warning as accepted noise rather than a blocker.
- 2026-07-25: Completed 2.3.1–2.9.1 — remaining MVP models (Unit, Lease, Payment, MaintenanceRequest/Photo/Comment, Notification) and all V2 models (UnitListing/Photo/Lead, RentalApplication, LeaseSignature, Vendor, Message, Expense) written to `schema.prisma`, all relations/back-relations wired, named relations added on `MaintenanceRequest` (tenant vs. assignee both FK to `User`). Indexes and `onDelete: Restrict` audited via a throwaway `migrate dev --create-only` inspection (deleted after review, not a real migration). Flagged that the "one active lease per unit" partial unique index isn't expressible in Prisma's schema DSL and needs raw SQL added by hand during the real migration in 2.10.1. `npx prisma validate`/`format` both clean on the full 18-model schema.

## 16. KNOWN ISSUES AND OPEN QUESTIONS

- **In-app e-signature vs. simple checkbox:** the drawn-signature (canvas) approach adds real UI/build effort vs. a simpler "I agree" checkbox + timestamp + IP log. Decide fidelity before building Phase 7.31 / lease-signature flow.
- **Tenant screening self-service form:** no real background check is performed — confirm the in-app disclaimer is strong enough to avoid landlords over-trusting self-reported data.
- **Multi-language (i18n) scope:** full i18n infra is a real time investment; consider English+Spanish only vs. deferring further.
- **WebSocket real-time layer:** meaningfully increases backend complexity — strong candidate to defer past MVP even though listed as V2.
- **Public listing pages / lead capture:** expands the app's identity toward "marketing tool" — confirm this scope expansion is still wanted.
- **Vendor directory:** kept deliberately lightweight (private contact list, not a marketplace) — confirm this matches intent.
- **Secrets hygiene:** a real Stripe test key was accidentally committed once already (resolved via history reset + rotation). `.env` files must stay gitignored; only `.env.example` (blank values) gets committed — applies equally to the real `DATABASE_URL`.
- **Tailwind v4 migration:** all checklist items referencing `tailwind.config.js` need to be interpreted as CSS `@theme`/`@custom-variant` edits in `index.css`, not config-file edits.
- **tsconfig fragility (ongoing theme):** `baseUrl`/`ignoreDeprecations` pinning has repeatedly produced version-inconsistent errors across both TS and, now, Prisma-adapter tooling. Current stable state on both tsconfigs: no `baseUrl`, no `references`, no `ignoreDeprecations` — deprecation warnings are accepted as non-blocking noise rather than chased. Do not reintroduce `bundler` moduleResolution on the backend (requires ESM `module`, breaks CommonJS execution) — if a future package genuinely needs `exports`-map resolution, prefer importing its concrete file path over switching the whole project's module system.
- **Prisma 7 defaults (new, confirmed 2.9.1):** (1) generated client output path is now `src/generated/prisma` by default, not `node_modules/@prisma/client` — gitignored, imported via relative path. (2) Default client pattern is the `@prisma/adapter-pg` driver adapter, not a bare `new PrismaClient()` — any future scaffolding/AI-generated Prisma snippets assuming the old pattern need to be corrected to the adapter pattern before use.
- **Partial unique index limitation:** Prisma's schema DSL cannot express a conditional/partial unique constraint (needed for "one active lease per unit," `WHERE status = 'ACTIVE'`). Must be added as raw SQL directly in the migration file generated by `prisma migrate dev` in 2.10.1 — flag this explicitly in that session so it isn't missed.
- **Windows PowerShell vs. bash commands:** user's terminal is PowerShell, not bash/WSL. Future instructions should default to `New-Item -ItemType Directory -Force -Path a, b, c` and `New-Item -ItemType File -Force -Path a, b, c` instead of `mkdir -p ...` / `touch a b c` — the Unix multi-arg forms fail with `PositionalParameterNotFound` in PowerShell.
- **1.9.2 verification gap:** Prisma→Supabase connection was confirmed by user statement only, no `db pull` output reviewed. 2.10.1 (the real migration) will serve as the actual connectivity confirmation.
- **Project dump upload:** an earlier "project dump" file referenced in session arrived empty on Claude's end — recommend re-uploading if it contained code/config/file-tree data not otherwise captured in this session log.
