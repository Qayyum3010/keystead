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

| Layer            | Technology                                                                                    | Why Chosen                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Frontend         | React (Vite) + TypeScript                                                                     | Shared components across landlord/tenant/public views; TS catches role/permission bugs at compile time       |
| CSS              | Tailwind CSS v4                                                                               | Fast, consistent dashboard styling with design-token discipline; CSS-first config via @theme, no config file |
| Components       | shadcn/ui (Base UI, Vega preset — Lucide/Inter)                                               | Accessible, owned/customizable (tables, dialogs, forms)                                                      |
| Animation        | Framer Motion (sparing use)                                                                   | Subtle modal/status/drawer transitions                                                                       |
| Icons            | lucide-react                                                                                  | Consistent icon set                                                                                          |
| Routing          | React Router                                                                                  | Client-side routing across public/landlord/tenant/public-listing route trees                                 |
| Data fetching    | TanStack Query (React Query)                                                                  | Caching, mutations, optimistic updates                                                                       |
| Backend          | Node.js + Express + TypeScript                                                                | Shared types with frontend, JSON REST API fit                                                                |
| Validation       | Zod                                                                                           | Request validation (Express has none built-in)                                                               |
| Database         | PostgreSQL (Supabase)                                                                         | Fundamentally relational domain (properties→units→leases→tenants→payments)                                   |
| ORM              | Prisma 7 (driver adapter: @prisma/adapter-pg)                                                 | Type-safe queries, versioned migrations; connection config lives in `prisma.config.ts`, not `schema.prisma`  |
| Auth             | Supabase Auth                                                                                 | Email/password + invite flows + Row-Level Security tied to Postgres                                          |
| Real-Time        | Supabase Realtime (V2)                                                                        | Live notifications/messaging/maintenance comments via Postgres change subscriptions, polling fallback        |
| File Storage     | Supabase Storage                                                                              | Lease PDFs, maintenance photos, signature captures; private buckets, signed URLs                             |
| Email            | Resend (not yet wired — currently using Supabase's built-in dev-tier email, see Known Issues) | Transactional email (invites, receipts, reminders)                                                           |
| Payments         | Stripe (Payment Intents)                                                                      | Card + ACH rent payments                                                                                     |
| E-Signature (V2) | signature_pad (OSS) + pdf-lib                                                                 | Free, self-built acknowledgment signature capture stamped onto PDF                                           |
| PDF Generation   | pdf-lib (fallback Puppeteer)                                                                  | Fills lease templates/stamps signatures/receipts                                                             |
| i18n (V2)        | react-i18next                                                                                 | English + Spanish translation files                                                                          |
| Deployment (FE)  | Vercel                                                                                        | Zero-config static/edge hosting                                                                              |
| Deployment (BE)  | Railway                                                                                       | Simple Node+Postgres hosting                                                                                 |
| Error tracking   | Sentry                                                                                        | Frontend + backend error capture                                                                             |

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
│ │ │ ├── useAuth.ts (not yet built), useTheme.ts, useMediaQuery.ts
│ │ │ └── useRealtimeNotifications.ts, useRealtimeComments.ts (V2)
│ │ ├── contexts/ # AuthContext.tsx (not yet built), theme-context.ts + ThemeContext.tsx, ToastContext
│ │ ├── lib/
│ │ │ ├── api/ # properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, auth.ts, reports.ts, uploads.ts
│ │ │ ├── validation/ # authSchemas.ts, propertySchemas.ts, leaseSchemas.ts (Zod, mirrors backend)
│ │ │ ├── apiClient.ts, queryClient.ts, motionVariants.ts, supabase.ts (live)
│ │ └── styles/ # index.css (Tailwind v4 @theme + design tokens)
│ ├── vite.config.ts
│ └── .env.example
├── /backend # Node + Express + TS REST API
│ ├── /src
│ │ ├── routes/ # auth.ts (live, full), properties.ts (live, invite-manager only so far), units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, tenants.ts, team.ts, webhooks.ts, uploads.ts, listings.ts (V2), applications.ts (V2), vendors.ts (V2), messages.ts (V2)
│ │ ├── controllers/ # authController.ts (live, full), propertyController.ts (live, invite-manager only), leaseController.ts (live, tenant-invite stub only), one per remaining route file above
│ │ ├── services/ # leaseService.ts, stripeService.ts, storageService.ts, pdfService.ts, notificationService.ts
│ │ ├── middleware/ # validate.ts (live), requireAuth.ts (live), requireRole.ts (live), requirePropertyAccess.ts (not yet built), rateLimit.ts, errorHandler.ts
│ │ ├── jobs/ # generateRentCharges.ts, applyLateFees.ts, scheduler.ts
│ │ ├── emails/templates/ # tenantInvite, paymentReceipt, paymentReceivedLandlord, rentDueReminder, rentOverdueAlert, lateFeeApplied, newMaintenanceRequest, maintenanceStatusUpdate, leaseExpiringSoon
│ │ ├── lib/ # supabase.ts (live), prisma.ts (live, PrismaClient + @prisma/adapter-pg)
│ │ ├── generated/prisma/ # Prisma 7 generated client output (gitignored) — import from folder root, NOT `/client` subpath (see Known Issues)
│ │ └── index.ts
│ ├── prisma/
│ │ ├── schema.prisma
│ │ ├── seed.ts
│ │ ├── rls_policies.sql # applied via `prisma db execute`, NOT tracked migrations (auth.\* incompatible with shadow DB)
│ │ ├── add_id_defaults.sql # applied via `prisma db execute` — DB-level gen_random_uuid() defaults
│ │ ├── RLS_TEST_NOTES.md # completed isolation test log
│ │ └── migrations/
│ ├── prisma.config.ts # Prisma 7 connection config — datasource.url + migrations.seed live here, NOT in schema.prisma
│ └── .env.example
├── /shared # Shared TS types (User, Property, Unit, Lease, Payment, MaintenanceRequest, Notification, etc.)
└── /docs # QA logs, roadmap, smoke test notes

## 6. DATABASE SCHEMA

**users** — id (UUID PK, DB-level default `gen_random_uuid()::text`) · email (UNIQUE) · password_hash (placeholder `"managed-by-supabase-auth"` for Supabase-Auth-backed accounts) · full_name · phone · role (ENUM: landlord, property_manager, tenant) · preferred_language (default 'en') · email_verified (bool) · created_at · updated_at

**properties** — id PK · landlord_id FK→users · name · address_line1/2 · city · state · zip_code · currency (default 'USD') · is_archived · created_at — Index: landlord_id

**property_managers** — id PK · user_id FK→users · property_id FK→properties · invited_by FK→users · status (ENUM: pending, active, revoked) · created_at — Unique: (user_id, property_id)

**units** — id PK · property_id FK→properties · unit_number · bedrooms · bathrooms (DECIMAL) · square_feet · base_rent (DECIMAL) · status (ENUM: vacant, occupied, maintenance) · created_at — Index: property_id · Unique: (property_id, unit_number)

**unit_listings** (V2) — id PK · unit_id FK→units UNIQUE · description · is_published · published_at · created_at

**listing_photos** (V2) — id PK · unit_listing_id FK · photo_url · sort_order

**listing_leads** (V2) — id PK · unit_listing_id FK · name · email · phone · message · created_at — Index: unit_listing_id

**rental_applications** (V2) — id PK · unit_id FK→units · applicant_name/email/phone · employment_info · income (DECIMAL) · prior_address · references (JSONB) · status (ENUM: pending, approved, rejected) · reviewed_by FK→users nullable · created_at

**leases** — id PK · unit_id FK→units · tenant_id FK→users · start_date · end_date · rent_amount (DECIMAL, CHECK >0) · deposit_amount · rent_due_day (INT, CHECK 1–28) · late_fee_type (ENUM: none, flat, percent) · late_fee_amount nullable · grace_period_days (default 0) · status (ENUM: active, expired, terminated) · lease_document_url · created_at — Index: unit_id, tenant_id · Partial unique index `leases_one_active_per_unit`: one active lease per unit_id, `WHERE status = 'ACTIVE'` (manual SQL, not Prisma DSL)

**lease_signatures** (V2) — id PK · lease_id FK · signer_id FK→users · signature_image_url · ip_address · signed_at — Index: lease_id

**payments** — id PK · lease_id FK · amount (DECIMAL) · payment_type (ENUM: rent, late_fee, deposit, other) · payment_method (ENUM: stripe_card, stripe_ach, cash, check, other) · status (ENUM: pending, completed, failed, refunded) · due_date · paid_date nullable · stripe_payment_intent_id nullable · recorded_by FK→users nullable · notes · created_at — Index: lease_id, status, due_date

**expenses** (V2) — id PK · property_id FK · category · amount · description · expense_date · recorded_by FK→users · created_at

**maintenance_requests** — id PK · unit_id FK→units · tenant_id FK→users · title · description · priority (ENUM: low, medium, high, urgent) · status (ENUM: open, in_progress, resolved, closed) · assigned_to FK→users nullable · estimated_resolution_date nullable · created_at · resolved_at — Index: unit_id, status

**maintenance_photos** — id PK · maintenance_request_id FK · photo_url · uploaded_at

**maintenance_comments** — id PK · maintenance_request_id FK · author_id FK→users · comment · created_at

**vendors** (V2) — id PK · landlord_id FK→users · name · trade · phone · notes · created_at

**messages** (V2) — id PK · lease_id FK · sender_id FK→users · body · read_at nullable · created_at — Index: lease_id

**notifications** — id PK · user_id FK→users · type · payload (JSONB) · read_at nullable · created_at — Index: user_id, read_at

Rules: `ON DELETE RESTRICT` on financial/historical tables (payments, leases). All FKs, status, and due_date fields indexed. RLS enabled on all 18 tables — landlord isolation (properties, units via join) and tenant isolation (leases, payments, maintenance_requests) — **fully tested end-to-end with real cross-account API calls at 2.13.1, all passing.** All `id` columns have a DB-level `gen_random_uuid()::text` default in addition to Prisma's, required for direct PostgREST/Supabase inserts that bypass Prisma.

**Schema + migration status: fully migrated and seeded on live Supabase Postgres.** 18 tables, RLS policies, grants, and UUID defaults all applied and verified working.

## 7. API ROUTES

All routes require `Authorization: Bearer <token>` unless marked Public.

**Auth (all live and tested):** POST /auth/signup (Public) · POST /auth/login (Public) · POST /auth/logout · GET /auth/me · POST /auth/forgot-password (Public) · POST /auth/reset-password (Public) · POST /auth/accept-invite (Public) · GET /auth/verify-email/status

**Properties:** POST /properties/:id/invite-manager (Landlord, live/tested) · GET /properties · POST /properties (Landlord) · GET /properties/:id · PATCH /properties/:id (Landlord) · DELETE /properties/:id (Landlord) · POST /properties/:id/archive (Landlord)

**Units:** GET /properties/:propertyId/units · POST /properties/:propertyId/units (Landlord/PM) · GET /units/:id · PATCH /units/:id (Landlord/PM) · DELETE /units/:id (Landlord)

**Listings (V2):** POST /units/:unitId/listing (Landlord) · PATCH /listings/:id (Landlord) · POST /listings/:id/publish · POST /listings/:id/unpublish · GET /public/listings/:id (Public) · POST /public/listings/:id/leads (Public) · GET /listings/:id/leads (Landlord)

**Applications (V2):** POST /units/:unitId/application-link (Landlord) · GET /public/apply/:token (Public) · POST /public/apply/:token (Public) · GET /applications (Landlord) · PATCH /applications/:id/status (Landlord) · POST /applications/:id/convert-to-lease (Landlord)

**Leases:** GET /leases · POST /leases (Landlord/PM, will call `generateTenantInvite()` stub from 3.7.2) · GET /leases/:id · PATCH /leases/:id (Landlord/PM) · POST /leases/:id/terminate (Landlord/PM) · POST /leases/:id/renew (Landlord/PM) · GET /leases/:id/document · POST /leases/:id/sign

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

- **Auth & Account:** email/password signup+verification, login/logout, invite-based accounts (tenant/PM) with resend/revoke, forgot/reset password, profile + notification-preference settings, account deactivation. Signup, login, logout, /me, forgot/reset password, accept-invite, and email-verification-status endpoints all built and tested working end-to-end against Supabase Auth. Real email-confirmation gate is now correctly enforced (`email_confirm: false` on signup) — actual email delivery is currently unreliable pending Resend integration (Phase 10), see Known Issues. (OAuth, 2FA, session mgmt, avatar upload, account deletion, email change deferred to V2.)
- **Properties/Units:** invite-manager endpoint live and tested (creates PENDING PropertyManager row, activated via accept-invite). Full CRUD, status tracking, delete-blocked-if-active-lease still pending (Phase 4). Public listings + lead capture deferred to V2.
- **Leases:** tenant-invite generation stub built and compiling (`generateTenantInvite()`), not yet wired to a real route — will be called from Phase 4's lease creation endpoint. Auto-generated lease PDF, expiration alerts, one-active-lease-per-unit enforcement (DB-level partial unique index, already in place), e-signature deferred to V2.
- **Rent & Payments:** schema and RLS isolation in place and tested; actual payment endpoints (manual recording, Stripe intent, rent-charge generation, late fees) are Phase 4 work, not yet built.
- **Maintenance:** schema and RLS isolation (SELECT + INSERT) in place and tested with real cross-account API calls, including a confirmed-rejected forged-tenant-id insert attempt. Actual CRUD endpoints are Phase 4 work.
- **Access control:** `requireAuth` (JWT validation + user attach) and `requireRole` (role gate) middleware both built and tested with real accounts (landlord passes a landlord-only test route, tenant correctly gets 403). `requirePropertyAccess` (PM scoped-access enforcement) not yet built.
- **Vendor directory (V2):** lightweight private contact list, not a marketplace — not yet built.
- **Tenant screening (V2):** self-declared application form, not yet built.
- **UX:** dark mode infra built (ThemeProvider/useTheme). Frontend AuthContext/useAuth/ProtectedRoute not yet built. Rest of UX polish (empty states, skeletons, toasts, etc.) is Phase 5+ work.
- **Notifications:** schema in place; invite emails currently only logged to console as stubs (`[INVITE STUB]`), not actually sent — real sending is Phase 10 (Resend integration).
- **Collaboration:** PM invite/scoped-access/revoke partially built (invite + accept-invite done, scoped access enforcement via `requirePropertyAccess` pending).
- **Admin/Reporting:** not yet built (Phase 4+).
- **AI:** none, explicitly out of scope.
- **Performance/Technical:** DB indexing confirmed via migration SQL audit. CORS done. Rate limiting not yet built.
- **Security:** Row-Level Security enabled and tested on all 18 tables — landlord isolation (properties, units) and tenant isolation (leases, payments, maintenance_requests) verified via real cross-account API tests. Backend `requireAuth`/`requireRole` middleware verified working as the primary REST API authorization layer (RLS serves as defense-in-depth for any direct Supabase access).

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

**Dark mode:** activated via `class="dark"` on `<html>`; implemented in Tailwind v4 via `@custom-variant dark (&:where(.dark, .dark *));` in index.css. `ThemeProvider`/`useTheme` built with localStorage persistence.

**Typography:** Inter (400/500/600/700/800/900) + Material Symbols Outlined for icons. Scale: display-lg 48px/700, headline-lg 32px/700 (H1 desktop, 24px mobile), headline-md 24px/700 (H2), headline-sm 20px/700 (H3/card titles), body-md 16px/400 (default), body-sm 14px/400, label-md 14px/600 (buttons/labels), label-sm 12px/600 (badges/captions).

**Spacing:** 4px base unit. Scale: 4/8/16/24/48/112px. Card padding 24px (16px mobile), section gaps 32–112px, form field gaps 16px.

**Border radius:** 4px chips/tags · 8px buttons/inputs/cards · 12px modals/large cards · 9999px pills/avatars/badges.

**Shadows:** card `0 1px 3px rgba(0,0,0,0.08)` · modal `0 10px 25px rgba(0,0,0,0.15)`.

**Breakpoints:** sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.

**Mobile nav:** off-canvas drawer (landlord/PM, translateX slide, 300ms) with backdrop blur; fixed bottom tab bar (tenant portal, 64px, 5 icons max).

**Key component styles:** buttons 44–48px height, 8px radius, primary/secondary/ghost/destructive variants, `active:scale-95`–`0.98` press feedback; inputs 44–48px height, 8px radius, focus ring `box-shadow: 0 0 0 2px rgba(59,110,165,0.15–0.2)`; tables collapse to stacked `data-label` cards below 768px; tabs become horizontal scroll-pills on mobile; modals become full-bleed bottom sheets below 640px.

**Icons:** Material Symbols Outlined, 1.5-equivalent stroke weight, 24px nav, 18–20px inline, 14–16px badges.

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
- **Phase 10 — Third-Party Integrations:** Stripe key switching/ACH, all Resend email templates (including replacing Supabase's dev-tier email for auth flows), domain verification, Supabase Storage hardening, Supabase Realtime (V2) + polling fallback.
- **Phase 11 — SaaS Payments & Billing:** Skipped, not a SaaS billing product.
- **Phase 12 — Error Handling, Loading States, Edge Cases:** Empty states, skeletons, inline validation, confirmation modals, toast feedback everywhere, Stripe decline handling, expired-token handling, global 401/403 handling, ErrorBoundary, offline handling.
- **Phase 13 — Full Responsiveness Audit:** Cross-screen consistency audit of sidebar/table/tab/modal responsive behaviors, touch targets, cross-browser, dark-mode contrast.
- **Phase 14 — Performance Optimization:** Code splitting, lazy image loading, React Query cache tuning, DB index audit, pagination, Lighthouse pass, bundle analysis, connection pooling.
- **Phase 15 — Testing & Bug Fixing:** Unit tests (rent/late-fee logic), integration tests (auth/leases/payments), RLS tests, manual QA journeys (landlord, tenant, PM, V2), bug triage/fix/regression.
- **Phase 16 — Deployment:** Vercel + Railway setup, env vars, production migrations, Stripe webhook + live keys, custom domain, production smoke test, automated backups.
- **Phase 17 — Post-Launch:** Sentry install, uptime monitoring, basic analytics, feedback channel, weekly error review, V2 rollout planning.

## 13. CURRENT PROGRESS

Last updated: 2026-07-26

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1, 0.10.1, 1.1.1–1.14.1 (all), 2.1.1–2.13.1 (all), 3.1.1, 3.1.2, 3.2.1, 3.3.1, 3.4.1, 3.5.1, 3.6.1, 3.6.2, 3.7.1, 3.7.2, 3.8.1, 3.9.1, 3.10.1, 3.10.2

Current subtask:
ID: 3.10.3
Title: Build requirePropertyAccess middleware
Goal: Middleware checks PM/landlord has access to :propertyId in params — rejects PM tokens without an active assignment to that property with 403
Files involved: /backend/src/middleware/requirePropertyAccess.ts
Dependency: 3.10.2 (done), 2.2.2 (done)

Next subtask:
ID: 3.11.1
Title: Build AuthContext
Goal: React context storing user, session, loading state, login/logout/signup functions
Files involved: /frontend/src/contexts/AuthContext.tsx

## 14. ACTIVE CODEBASE

**/backend/package.json** — deps: express, cors, dotenv, zod, prisma + @prisma/adapter-pg + pg (+@types/pg), bcryptjs (+@types/bcryptjs), @supabase/supabase-js, ts-node, ts-node-dev, typescript.

**/backend/prisma.config.ts** — Prisma 7 connection config (replaces `datasource.url` in schema.prisma):

```ts
import { defineConfig } from "prisma/config";
import "dotenv/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
  migrations: {
    seed: "ts-node prisma/seed.ts",
  },
});
```

**/backend/tsconfig.json** — `moduleResolution: "node"`, `rootDir: ".."`, `@shared/*` alias. No `baseUrl`/`references`/`ignoreDeprecations`.

**/backend/src/index.ts** — `import "dotenv/config"` first line, CORS, `express.json()` before routes, mounts `app.use("/auth", authRoutes)` and `app.use("/properties", propertyRoutes)`, `/health` route, `app.listen()` last. Temporary `/_test-landlord-only` scaffolding route (added for 3.10.2 testing) removed after confirming `requireRole` worked.

**/backend/src/middleware/validate.ts** — Generic Zod `validate(schema)` middleware, live.

**/backend/src/middleware/requireAuth.ts** — Verifies bearer token via `supabaseAdmin.auth.getUser()`, looks up matching Prisma user, attaches `req.user = { id, email, fullName, role }`. Uses `declare global { namespace Express { interface Request {...} } }` for type augmentation, with `/* eslint-disable @typescript-eslint/no-namespace */` / `/* eslint-enable */` wrapping the whole block (block-form disable required — `eslint-disable-next-line` didn't reliably suppress it). Tested: rejects missing/invalid tokens with 401, accepts valid ones.

**/backend/src/middleware/requireRole.ts** — `requireRole(...allowedRoles)` returns middleware checking `req.user.role` against the allowed list, 403 if not authenticated-appropriate. Tested live: landlord passes a landlord-only route (200), tenant correctly blocked (403 "Insufficient permissions for this action").

**/backend/src/lib/supabase.ts** — `supabaseAdmin` client, `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`, `autoRefreshToken: false`, `persistSession: false`.

**/backend/src/lib/prisma.ts** — Imports `PrismaClient` from `"../generated/prisma"` (folder root, NOT `/client` subpath — that's a 23-byte stub with `PrismaClient<never,...>` typing). `PrismaPg` adapter with `DATABASE_URL`.

**/backend/src/generated/prisma/** — gitignored, always import from folder root.

**/backend/src/controllers/authController.ts** — Full, consolidated, all exports present and tested live: `signup` (email_confirm: **false** — real verification gate now enforced), `login`, `logout` (revokes session via `supabaseAdmin.auth.admin.signOut`), `me`, `forgotPassword` (generic response regardless of match, to prevent enumeration), `resetPassword` (accepts any valid session token, not reset-specific), `acceptInvite` (activates invited PM/tenant accounts, flips `PropertyManager.status` to ACTIVE), `checkVerificationStatus`.

**/backend/src/routes/auth.ts** — All 8 routes mounted: signup, login, logout, GET /me (requireAuth), forgot-password, reset-password, accept-invite, GET /verify-email/status (requireAuth). Full consolidated version confirmed working after earlier incomplete-import issues were fixed.

**/backend/src/controllers/propertyController.ts** — `inviteManager`: verifies caller owns the property, creates-or-reuses an invited user (Supabase Auth `email_confirm: false` — correct/intentional here, distinct from the earlier signup placeholder bug), creates a `PENDING` PropertyManager row. Invite email currently just console-logged as a stub. Tested live.

**/backend/src/routes/properties.ts** — `POST /:id/invite-manager` (requireAuth + validate), mounted at `/properties` in `index.ts`.

**/backend/src/controllers/leaseController.ts** — `generateTenantInvite(email, fullName)`: plain async function (not a route handler), creates-or-reuses a Supabase Auth + Prisma tenant user unconfirmed until accept-invite. Compiles clean; will be called from Phase 4's real `POST /leases` once built. Invite email stubbed to console.log.

**/backend/prisma/schema.prisma** — Full MVP+V2 schema, all 18 models, migrated live to Supabase. `datasource` block has no `url`/`directUrl` (lives in `prisma.config.ts` now).

**/backend/prisma/seed.ts** — Creates real Supabase Auth users first (`email_confirm: true` for seed data specifically — fine since these are fixed test accounts, distinct from the real signup flow), reuses their id for Prisma rows. 1 landlord, 3 tenants, 2 properties, 5 units, 3 leases, 3 payments. Imports `PrismaClient` from `"../src/generated/prisma"` (folder root).

**/backend/prisma/rls_policies.sql** — RLS enable + grants + landlord/tenant policies, applied via `npx prisma db execute --file prisma/rls_policies.sql` (never `migrate dev` — `auth.*` incompatible with shadow DB). Must be manually reapplied after any `prisma migrate reset`.

**/backend/prisma/add_id_defaults.sql** — `gen_random_uuid()::text` DB-level defaults on all `id` columns, same `db execute` / reset-caveat pattern as RLS.

**/backend/prisma/RLS_TEST_NOTES.md** — Full tenant (leases/payments/maintenance_requests) and landlord (properties/units) isolation test results, all passing, including a confirmed-rejected forged-tenant-id INSERT.

**/frontend/src/lib/supabase.ts** — `supabase` client using `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`. Not yet consumed by any real component — `AuthContext` (3.11.1) is the next thing to wire it into.

**/frontend/src/contexts/theme-context.ts** + **ThemeContext.tsx**, **/frontend/src/hooks/useTheme.ts**, **/frontend/src/App.tsx** — unchanged from Phase 1, still placeholder test button.

**/shared/types/index.ts** — unchanged from Phase 1.

**Environment variables, `backend/.env`:** `DATABASE_URL` (pooled, 6543), `DIRECT_URL` (direct, 5432), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_URL` (added 3.6.1, `http://localhost:5173`), `PORT`.

**Environment variables, `frontend/.env`:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

**Test accounts:**

- `landlord@keystead.test` / `password123` — owns Maple Court + Oak Ridge Apartments
- `tenant1@keystead.test` / `password123` — Maple Court 1A, $1500/mo
- `tenant2@keystead.test` / `password123` — Maple Court 1B, $1200/mo
- `tenant3@keystead.test` / `password123` — Oak Ridge 101, $1100/mo
- `landlord2@keystead.test` / `password123` — 0 properties, RLS isolation control account
- `newpm@keystead.test` / `realpassword123` — invited PM, accepted, ACTIVE on Maple Court
- `oyedepoabdulqayyum@gmail.com` / `newpassword456` — real email, used for password-reset flow testing (password was changed from `password123` during 3.6.2 testing)

**Verification status:** `npx tsc --noEmit` clean in both `/frontend` and `/backend`. All Phase 3 auth endpoints built so far (signup through requireRole) tested live via real HTTP calls, not just code review.

## 15. SESSION LOG

- 2026-07-15: Planning complete.
- 2026-07-15: Phase 0 complete.
- 2026-07-16: GitHub push-protection incident resolved (Stripe key rotation + history reset).
- 2026-07-16: Phase 1 subtasks 1.1.1–1.9.1 complete.
- 2026-07-16: Tailwind v4 correction (CSS-first, no config file).
- 2026-07-16: shadcn init fixed via `@/*` alias.
- 2026-07-16 to 2026-07-25: tsconfig fragility resolved (dropped `baseUrl`/`references`/`ignoreDeprecations`).
- 2026-07-25: 1.9.2 complete, Phase 1 fully done.
- 2026-07-25: 1.10.1/1.10.2 complete — dark mode, Fast Refresh fix (split context/provider files).
- 2026-07-25: 1.11.1/1.11.2/1.12.1 complete — folder scaffolding, CORS, PowerShell syntax note.
- 2026-07-25: 1.13.1/1.14.1 complete.
- 2026-07-25: 2.1.1–2.2.2 complete — discovered 4 major Prisma 7 architecture changes (generated client path, exports-map resolution, driver-adapter default, tsconfig re-fragility).
- 2026-07-25: 2.3.1–2.9.1 complete — all models written, schema typo + missing back-relations found and fixed via full-file review.
- 2026-07-26 (early AM): 2.10.1/2.11.1 complete — Prisma 7 config migration (`prisma.config.ts` datasource/seed config), `DIRECT_URL` added, generated-client import path bug found and fixed.
- 2026-07-26: 2.12.1–2.13.1 complete — the most complex debugging arc so far: `auth.*` SQL incompatible with `migrate dev`'s shadow DB (pivoted to `prisma db execute`); `migrate reset` silently drops non-tracked SQL (RLS + UUID defaults now must be manually reapplied after any reset); missing Supabase role grants (`42501` errors) required explicit `GRANT`/`ALTER DEFAULT PRIVILEGES`; seed script had to create real Supabase Auth users (not just Prisma rows) for login/RLS to work; `gen_random_uuid()` needed as a real Postgres default since Prisma's `@default(uuid())` is ORM-side only; `email_confirm: false` on signup silently blocked login until understood. Full tenant + landlord RLS isolation verified with real cross-account tests, documented in `RLS_TEST_NOTES.md`.
- 2026-07-26: 3.1.1–3.3.1 complete — Supabase clients (BE/FE), signup, login, all tested live.
- 2026-07-26: 3.4.1–3.10.2 complete, in one extended batch:
  - 3.4.1 logout, 3.5.1 `/auth/me` + `requireAuth` middleware (built together since `/me` was the first consumer).
  - 3.6.1 forgot-password: hit and diagnosed a `.test` TLD rejection from Supabase's `/recover` endpoint specifically (not from Zod or general signup/login) — `.test` is a reserved non-routable TLD; real deliverable emails required for this one flow. Then hit Supabase's dev-tier email rate limit (`over_email_send_rate_limit`, 429) after repeated testing — confirmed as an expected dev-tier constraint, not a bug; real fix is Resend integration in Phase 10.
  - 3.6.2 reset-password: worked around the email rate limit by using a normal login-issued token directly (Supabase doesn't distinguish "reset tokens" from regular session tokens) — fully validated the endpoint's logic (old password rejected, new password works) without depending on flaky dev-tier email delivery.
  - 3.7.1 invite-manager, 3.7.2 tenant-invite stub (compiles, not yet wired to a route — deferred to Phase 4 lease creation), 3.8.1 accept-invite (tested via the PM invited in 3.7.1, confirmed `PropertyManager.status` flips PENDING→ACTIVE).
  - 3.9.1 email verification status endpoint — and, critically, flipped `/auth/signup`'s `email_confirm` from `true` back to `false`, restoring the real verification gate (it had been set to `true` earlier purely to unblock RLS testing, which was explicitly flagged as a placeholder at the time). Confirmed the gate now correctly blocks login for unconfirmed accounts.
  - 3.10.1 requireAuth confirmed (already built for 3.5.1); 3.10.2 requireRole built and tested live (landlord 200, tenant 403).
  - Repeated file-completeness gaps: `authController.ts` and `routes/auth.ts` each needed a full-file consolidation partway through, since several individual subtask diffs (`resetPassword`, `acceptInvite`, `checkVerificationStatus` and their route wiring) were given as instructions but not fully saved/applied before moving to the next subtask. Also hit and fixed an ESLint `no-namespace` false-flag on `requireAuth.ts`'s Express type augmentation — `eslint-disable-next-line` didn't reliably suppress it; switched to a block-form `/* eslint-disable */`/`/* eslint-enable */` pair.

## 16. KNOWN ISSUES AND OPEN QUESTIONS

- **In-app e-signature vs. simple checkbox:** decide before Phase 7.
- **Tenant screening self-service form:** confirm disclaimer strength.
- **Multi-language (i18n) scope:** confirm English+Spanish only.
- **WebSocket real-time layer:** candidate to defer past MVP.
- **Public listing pages / lead capture:** confirm scope still wanted.
- **Vendor directory:** confirm lightweight-only scope.
- **Secrets hygiene:** `.env` gitignored, only `.env.example` committed; one past incident already resolved.
- **Tailwind v4 migration:** all config-file references are now CSS `@theme`/`@custom-variant` edits.
- **tsconfig fragility:** no `baseUrl`/`references`/`ignoreDeprecations` on either config; don't reintroduce `bundler` moduleResolution on backend.
- **Prisma 7 architecture (confirmed across 2.1.1–2.13.1):** generated client path is `src/generated/prisma`; **always import from folder root, never `/client` subpath** (recurring bug — hit multiple times); default is `@prisma/adapter-pg` driver-adapter pattern; connection URLs and seed config live in `prisma.config.ts`, not `schema.prisma`/`package.json`; `prisma db execute` takes no `--schema` flag.
- **RLS + Prisma migrate incompatible for `auth.*` SQL:** shadow DB has no `auth` schema — all RLS/grant SQL lives in `rls_policies.sql`, applied via `db execute` only, never `migrate dev`.
- **`prisma migrate reset` does NOT replay `db execute` scripts:** `rls_policies.sql` and `add_id_defaults.sql` must be manually reapplied after any reset — already caused one full debugging detour.
- **Tables created via Prisma need explicit Supabase role grants** beyond `ENABLE ROW LEVEL SECURITY` alone — captured in `rls_policies.sql`, same reset caveat.
- **`id` columns need a real Postgres-level default**, not just Prisma's `@default(uuid())` — added via `add_id_defaults.sql`, same reset caveat.
- **Seed script must create real Supabase Auth users**, not just Prisma rows, or login/RLS `auth.uid()` matching fails.
- **`/auth/signup`'s `email_confirm` is now correctly `false`** (real verification gate active) — but actual email delivery for verification/reset/invite flows is currently unreliable:
  - Supabase's `/recover` endpoint rejects reserved TLDs like `.test` outright (`400`) — use real deliverable addresses for any test involving actual email sending.
  - Supabase's built-in dev-tier email has a very low rate limit (hit `over_email_send_rate_limit`/429 during testing) and is generally not meant for repeated development testing — only reliably tested once via a real Gmail address before hitting the limit.
  - **Real fix, not yet done:** wire Resend as Supabase's custom SMTP provider (Project Settings → Auth → SMTP Settings) — planned for Phase 10, Third-Party Integrations. Until then, expect email-dependent flows (forgot-password, invite emails, verification emails) to be unreliable or require manual `UPDATE auth.users SET email_confirmed_at = now()` workarounds in Supabase SQL Editor for testing.
  - All invite flows (`inviteManager`, `generateTenantInvite`) currently only `console.log` a `[INVITE STUB]` message instead of sending real email — intentional placeholder, real sending also waits on Phase 10.
- **Windows PowerShell vs. bash/Unix syntax:** use `New-Item`, not `mkdir -p`/`touch`.
- **`code path/to/file` does NOT create the file on disk** unless content is pasted and saved — caused multiple "Cannot find module" detours this session. Verify with `dir`/`type` when in doubt; prefer direct file-write methods over edit-and-manually-save for reliability.
- **Access tokens expire in ~1 hour:** always mint a fresh token immediately before manual testing — stale tokens produce misleading empty-result/401 behavior.
- **ESLint `no-namespace` on Express type augmentation:** `declare global { namespace Express {...} }` is the correct, necessary pattern for extending `Request` — not a code smell. `eslint-disable-next-line` doesn't reliably suppress the rule here; use block-form `/* eslint-disable */` / `/* eslint-enable */` instead.
- **Instruction-to-file-save gaps recurred multiple times this session** (`lib/supabase.ts`, `routes/auth.ts`, `controllers/authController.ts` all needed re-creation or full-file consolidation after partial/missed saves). When a controller or routes file has accumulated several incremental additions across subtasks, doing a full-file review/rewrite periodically (as done for `authController.ts` and `routes/auth.ts` this session) catches drift that diff-by-diff instructions can miss.
- **1.9.2 verification gap:** resolved, 2.10.1 is the real connectivity proof.
- **Project dump upload:** an earlier "project dump" file arrived empty on Claude's end — re-upload if it had data not otherwise captured in this session log.
