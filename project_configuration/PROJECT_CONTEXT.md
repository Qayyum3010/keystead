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
| ---------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------|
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
│ │ ├── pages/ # One file per screen (Landing, Login (live, stub), Signup, LandlordDashboard, PropertyDetail, LeaseDetail, TenantDashboard, MakePayment, etc.)
│ │ ├── layouts/ # LandlordLayout, TenantLayout
│ │ ├── routes/ # publicRoutes, landlordRoutes, tenantRoutes
│ │ ├── hooks/
│ │ │ ├── queries/ # useProperties, useUnits, useLeases, usePayments, useMaintenanceRequests
│ │ │ ├── useAuth.ts (live), useTheme.ts, useMediaQuery.ts
│ │ │ └── useRealtimeNotifications.ts, useRealtimeComments.ts (V2)
│ │ ├── contexts/ # auth-context.ts + AuthContext.tsx (live), theme-context.ts + ThemeContext.tsx, ToastContext
│ │ ├── components/ProtectedRoute.tsx (live)
│ │ ├── lib/
│ │ │ ├── api/ # properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, auth.ts, reports.ts, uploads.ts
│ │ │ ├── validation/ # authSchemas.ts, propertySchemas.ts, leaseSchemas.ts (Zod, mirrors backend)
│ │ │ ├── apiClient.ts, queryClient.ts, motionVariants.ts, supabase.ts (live)
│ │ └── styles/ # index.css (Tailwind v4 @theme + design tokens)
│ ├── vite.config.ts
│ └── .env.example
├── /backend # Node + Express + TS REST API
│ ├── /src
│ │ ├── routes/ # auth.ts (live, full), properties.ts (live, full CRUD + invite), units.ts (live), leases.ts (live, full lifecycle), payments.ts (live, manual/stripe-intent/summary/refund), maintenance.ts (live, full), webhooks.ts (live, Stripe), notifications.ts, tenants.ts, team.ts, uploads.ts, listings.ts (V2), applications.ts (V2), vendors.ts (V2), messages.ts (V2)
│ │ ├── controllers/ # authController.ts (live, full), propertyController.ts (live, full CRUD), unitController.ts (live), leaseController.ts (live, full lifecycle: create/list/detail/update/terminate/renew), paymentController.ts (live: manual, stripe-intent, summary, refund), webhookController.ts (live), maintenanceController.ts (live: create/list/status/assign/photos/comments), one per remaining route file above
│ │ ├── services/ # propertyAccessService.ts (live), leaseService.ts (live, pure validation + Vitest tests), stripeService.ts (live: createPaymentIntent, createRefund), storageService.ts, pdfService.ts, notificationService.ts
│ │ ├── middleware/ # validate.ts (live), requireAuth.ts (live), requireRole.ts (live), requirePropertyAccess.ts (live), rateLimit.ts, errorHandler.ts
│ │ ├── jobs/ # generateRentCharges.ts (live), scheduler.ts (live, node-cron — rent charges + late fees), applyLateFees.ts (live)
│ │ ├── emails/templates/ # tenantInvite, paymentReceipt, paymentReceivedLandlord, rentDueReminder, rentOverdueAlert, lateFeeApplied, newMaintenanceRequest, maintenanceStatusUpdate, leaseExpiringSoon
│ │ ├── lib/ # supabase.ts (live), prisma.ts (live, PrismaClient + @prisma/adapter-pg)
│ │ ├── generated/prisma/ # Prisma 7 generated client output (gitignored) — import from folder root, NOT `/client` subpath (see Known Issues)
│ │ └── index.ts (live)
│ ├── prisma/
│ │ ├── schema.prisma
│ │ ├── seed.ts
│ │ ├── rls_policies.sql # applied via `prisma db execute`, NOT tracked migrations (auth.\* incompatible with shadow DB)
│ │ ├── add_id_defaults.sql # applied via `prisma db execute` — DB-level gen_random_uuid() defaults
│ │ ├── RLS_TEST_NOTES.md # completed isolation test log
│ │ └── migrations/
│ ├── prisma.config.ts # Prisma 7 connection config — datasource.url + migrations.seed live here, NOT in schema.prisma
│ ├── vitest.config.ts # live, added 4.4.1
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

**Properties (all live and tested):** GET /properties · POST /properties (Landlord) · PATCH /properties/:id (Landlord/PM) · DELETE /properties/:id (Landlord/PM, blocked if active leases) · POST /properties/:id/archive (Landlord/PM) · POST /properties/:id/invite-manager (Landlord/PM)

**Units (all live and tested):** GET /units?propertyId= · POST /units (Landlord/PM) · PATCH /units/:id (Landlord/PM) · DELETE /units/:id (Landlord/PM, blocked if active lease)

**Listings (V2):** POST /units/:unitId/listing (Landlord) · PATCH /listings/:id (Landlord) · POST /listings/:id/publish · POST /listings/:id/unpublish · GET /public/listings/:id (Public) · POST /public/listings/:id/leads (Public) · GET /listings/:id/leads (Landlord)

**Applications (V2):** POST /units/:unitId/application-link (Landlord) · GET /public/apply/:token (Public) · POST /public/apply/:token (Public) · GET /applications (Landlord) · PATCH /applications/:id/status (Landlord) · POST /applications/:id/convert-to-lease (Landlord)

**Leases (full lifecycle live and tested):** GET /leases?propertyId=&unitId=&status= · POST /leases (Landlord/PM, calls `generateTenantInvite()`) · GET /leases/:id · PATCH /leases/:id (Landlord/PM, requires `auditNote`) · POST /leases/:id/terminate (Landlord/PM) · POST /leases/:id/renew (Landlord/PM) · GET /leases/:id/document · POST /leases/:id/sign

**Payments (live and tested through 4.7.4):** GET /leases/:leaseId/payments · POST /leases/:leaseId/payments/manual (Landlord/PM) · POST /leases/:leaseId/payments/stripe-intent (Tenant, or Landlord/PM on tenant's behalf) · GET /payments/summary (Landlord/PM/Tenant, scoped) · POST /payments/:id/refund (Landlord/PM — real Stripe refund if Stripe-paid, direct status flip for cash/check) · POST /webhooks/stripe (Stripe signature, live — reconciles payment status on `payment_intent.succeeded`/`payment_intent.payment_failed`)

**Expenses (V2):** GET /properties/:propertyId/expenses (Landlord) · POST /properties/:propertyId/expenses (Landlord) · DELETE /expenses/:id (Landlord)

**Maintenance (live and tested through 4.9.3):** GET /maintenance-requests?propertyId=&unitId=&status= (role-scoped) · POST /maintenance-requests (Tenant on own active lease's unit, or Landlord/PM on tenant's behalf with `tenantId`) · PATCH /maintenance-requests/:id/status (Landlord/PM, auto-sets/clears `resolvedAt`) · POST /maintenance-requests/:id/assign (Landlord/PM) · POST /maintenance-requests/:id/photos (Tenant/Landlord/PM with access) · POST /maintenance-requests/:id/comments (Tenant/Landlord/PM with access) · GET /maintenance-requests/:id (not yet built — flagged as a gap, see Known Issues)

**Vendors (V2):** GET /vendors (Landlord) · POST /vendors (Landlord) · PATCH /vendors/:id (Landlord) · DELETE /vendors/:id (Landlord)

**Messaging (V2):** GET /leases/:leaseId/messages · POST /leases/:leaseId/messages · PATCH /messages/:id/read

**Notifications:** GET /notifications · PATCH /notifications/:id/read · PATCH /notifications/read-all

**Dashboard:** GET /dashboard/landlord · GET /dashboard/tenant

**Background jobs (not routes, but relevant to API behavior):** `generateRentCharges` — creates a `PENDING` RENT `Payment` row per ACTIVE lease each month on `rent_due_day`, run via node-cron daily at 02:00 (configurable, `RENT_CHARGE_CRON`), idempotent. `applyLateFees` — creates a `PENDING` LATE_FEE `Payment` row per overdue RENT payment once its grace period elapses (FLAT or PERCENT-of-rent amount per lease config), idempotent via a `notes` marker referencing the source payment id, run via node-cron daily at 02:10 (configurable, `LATE_FEE_CRON`).

## 8. ALL SCREENS

**Public:** `/` Landing — marketing entry, drives to signup/login. Responsive: nav collapses to hamburger on mobile. · `*` 404 — catch-all, "Go to Dashboard/Home" CTA. · 500 error boundary page — "Try Again" / "Go to Dashboard".

**Auth:** `/signup` Sign Up (landlord). `/login` Log In (live, minimal stub — role-based redirect working, full design pass pending Phase 7). `/forgot-password` request reset link. `/reset-password?token=` set new password. `/verify-email` prompt to confirm email, resend with 60s cooldown. `/accept-invite?token=` tenant/PM activates account.

**Onboarding:** `/onboarding` 3-step wizard (Add Property → Add Unit → Invite Tenant), skippable.

**Landlord/PM app** (shared shell: sidebar desktop / drawer or bottom nav mobile): `/dashboard` portfolio overview (occupancy, income, tickets, expiring leases) — currently a placeholder behind ProtectedRoute. `/properties` list, `/properties/new` & `/properties/:id/edit` form, `/properties/:id` detail (Units/Financials/Leads tabs). `/units/:id` detail (current lease, specs, history tabs). `/leases` list, `/leases/new` create, `/leases/:id` detail (terms, document, ledger) + Record Payment modal. `/payments` portfolio-wide ledger + CSV export. `/maintenance` queue, `/maintenance/:id` detail (status, comments, photos). `/tenants` directory, `/tenants/:id` detail. `/team` PM management (Landlord only). `/reports` financial summary (Landlord only). `/settings/account`, `/settings/notifications`. Notifications bell dropdown (`/notifications` full-page fallback on mobile).

**Tenant Portal** (mobile-first, bottom tab bar): `/portal` dashboard (balance, lease summary, open tickets) — currently a placeholder behind ProtectedRoute. `/portal/lease` lease view + PDF download. `/portal/lease/sign` (V2) signature capture. `/portal/payments` history + receipts. `/portal/payments/pay` Stripe checkout. `/portal/maintenance` list, `/portal/maintenance/new` submit, `/portal/maintenance/:id` detail. `/portal/settings` profile + emergency contact.

**Messaging (V2):** `/messages`, `/portal/messages` inbox · `/messages/:leaseId` thread.

**Listings/Applications/Vendors (V2, Landlord + Public):** `/units/:unitId/listing` create/edit · `/listings/:id` public page + lead form (Public) · `/properties/:id/leads` review leads · `/apply/:token` public application form (Public) · `/applications`, `/applications/:id` review/approve/convert · `/vendors` contact directory.

Total: 47 screens (see NAVIGATION MAP in `_user_flows_and_screens.md` for full route tree).

## 9. COMPLETE FEATURE LIST SUMMARY

- **Auth & Account:** email/password signup+verification, login/logout, invite-based accounts (tenant/PM) with resend/revoke, forgot/reset password, profile + notification-preference settings, account deactivation. Signup, login, logout, /me, forgot/reset password, accept-invite, and email-verification-status endpoints all built and tested working end-to-end against Supabase Auth. Real email-confirmation gate is now correctly enforced (`email_confirm: false` on signup) — actual email delivery is currently unreliable pending Resend integration (Phase 10), see Known Issues. Frontend `AuthContext`/`useAuth`/`ProtectedRoute`/role-based login redirect all live and tested. (OAuth, 2FA, session mgmt, avatar upload, account deletion, email change deferred to V2.)
- **Properties/Units:** Full CRUD live and tested — list/create/update/delete (blocked if active leases)/archive, invite-manager. `requirePropertyAccess` middleware enforces landlord-owner-or-active-PM scoping server-side. Public listings + lead capture deferred to V2.
- **Leases:** Full lifecycle live and tested — create (wires `generateTenantInvite()`), list (filterable by property/unit/status, scoped by role), detail, update (requires audit note, logged server-side pending a real audit_log table), terminate (frees unit to VACANT), renew (old lease → EXPIRED, new ACTIVE lease created, one-active-per-unit preserved). Lease validation logic extracted into `leaseService.ts` (pure functions, Vitest-tested) for reuse by rent/late-fee jobs. Auto-generated lease PDF, expiration alerts, e-signature deferred to V2.
- **Rent & Payments:** Monthly rent-charge generation (`generateRentCharges`) and late-fee generation (`applyLateFees`) both live, idempotent, and node-cron scheduled (daily 02:00/02:10, configurable). Manual payment recording (Landlord/PM, marks COMPLETED immediately) and Stripe Payment Intent creation (Tenant or Landlord/PM) both live and tested. Payment summary aggregation (collected/overdue/expected, role-scoped) live. Refund endpoint live — issues a real Stripe refund for Stripe-paid payments, direct status flip for cash/check. Stripe webhook handler live — verifies signature, reconciles payment status on `payment_intent.succeeded`/`payment_intent.payment_failed`. Still uses `method: "OTHER"` as a placeholder on auto-generated rent/late-fee charges until a real payment method is recorded (`Payment.method` non-nullable — flagged design gap, not yet resolved). CSV export (4.15.1) not yet built.
- **Maintenance:** Full ticket lifecycle live and tested — create (tenant on own active lease's unit, or landlord/PM on tenant's behalf), list (role-scoped, filterable by property/unit/status), status update (auto-sets/clears `resolvedAt`), assign (to any user, typically a PM), photos, comments. RLS isolation (SELECT + INSERT) confirmed at 2.13.1. `GET /maintenance-requests/:id` (single-ticket detail) not yet built — flagged gap.
- **Access control:** `requireAuth`, `requireRole`, and `requirePropertyAccess` (landlord-owner-or-active-PM, scoped to `:propertyId`/`:id`) all built and tested. A shared `userHasPropertyAccess`/`userHasLeaseAccess`/`userHasMaintenanceAccess` helper pattern is reused across units/leases/payments/maintenance controllers for non-`:propertyId`-shaped routes — noted as a minor duplication with `requirePropertyAccess`'s inline logic, worth consolidating later.
- **Vendor directory (V2):** lightweight private contact list, not a marketplace — not yet built.
- **Tenant screening (V2):** self-declared application form, not yet built.
- **UX:** dark mode infra built (ThemeProvider/useTheme). Frontend `AuthContext`/`useAuth`/`ProtectedRoute` live; minimal `Login` page live (role-based redirect working, full design pass deferred to Phase 7 — currently `navigate()` is called in render body, not `useEffect`, a known rough edge). Basic React Router wired (`BrowserRouter` + `/login`, `/dashboard`, `/portal`, `/` routes) ahead of schedule, as a hard prerequisite for 3.12.1/3.13.1. Rest of UX polish (empty states, skeletons, toasts, etc.) is Phase 5+ work.
- **Notifications:** schema in place; invite emails currently only logged to console as stubs (`[INVITE STUB]`), not actually sent — real sending is Phase 10 (Resend integration).
- **Collaboration:** PM invite/scoped-access/revoke fully built (invite, accept-invite, and `requirePropertyAccess` enforcement all live and tested).
- **Admin/Reporting:** not yet built (Phase 4+).
- **AI:** none, explicitly out of scope.
- **Performance/Technical:** DB indexing confirmed via migration SQL audit. CORS done. Rate limiting not yet built. Vitest added to backend (4.4.1) for unit testing `leaseService.ts`.
- **Security:** Row-Level Security enabled and tested on all 18 tables — landlord isolation (properties, units) and tenant isolation (leases, payments, maintenance_requests) verified via real cross-account API tests. Backend `requireAuth`/`requireRole`/`requirePropertyAccess` middleware verified working as the primary REST API authorization layer (RLS serves as defense-in-depth for any direct Supabase access). Stripe webhook signature verification live, protecting `/webhooks/stripe` from spoofed events.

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

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1, 0.10.1, 1.1.1–1.14.1 (all), 2.1.1–2.13.1 (all), 3.1.1, 3.1.2, 3.2.1, 3.3.1, 3.4.1, 3.5.1, 3.6.1, 3.6.2, 3.7.1, 3.7.2, 3.8.1, 3.9.1, 3.10.1, 3.10.2, 3.10.3, 3.11.1, 3.11.2, 3.12.1, 3.13.1, 4.1.1, 4.1.2, 4.1.3, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.4.1, 4.5.1, 4.5.2, 4.6.1, 4.6.2, 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.8.1, 4.9.1, 4.9.2, 4.9.3

Current subtask:
ID: 4.10.1
Title: Build notification service
Goal: Internal service function `createNotification(userId, type, payload)` called by other controllers
Files involved: /backend/src/services/notificationService.ts
Dependency: 2.7.1 (done)

Next subtask:
ID: 4.10.2
Title: Build notification routes
Goal: `GET /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`
Files involved: /backend/src/routes/notifications.ts, /backend/src/controllers/notificationController.ts
Dependency: 4.10.1

## 14. ACTIVE CODEBASE

**/backend/package.json** — deps: express, cors, dotenv, zod, prisma + @prisma/adapter-pg + pg (+@types/pg), bcryptjs (+@types/bcryptjs), @supabase/supabase-js, node-cron (+@types/node-cron, added 4.5.2), stripe (added 4.7.2), ts-node, ts-node-dev, typescript. devDeps also add vitest (added 4.4.1).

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

**/backend/vitest.config.ts** — live, added 4.4.1:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
  },
});
```

**/backend/tsconfig.json** — `moduleResolution: "node"`, `rootDir: ".."`, `@shared/*` alias. No `baseUrl`/`references`/`ignoreDeprecations`.

**/backend/src/index.ts** — full current content:

```ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import propertyRoutes from "./routes/properties";
import unitRoutes from "./routes/units";
import leaseRoutes from "./routes/leases";
import paymentRoutes, { leasePaymentsRouter } from "./routes/payments";
import webhookRoutes from "./routes/webhooks";
import maintenanceRoutes from "./routes/maintenance";
import { startScheduler } from "./jobs/scheduler";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
  "http://localhost:5173", // Vite dev server
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

// Stripe webhook needs the raw body for signature verification — must be
// mounted BEFORE express.json() below, or the body will already be parsed.
app.use("/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/properties", propertyRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/units", unitRoutes);
app.use("/leases", leaseRoutes);
app.use("/leases/:leaseId/payments", leasePaymentsRouter);
app.use("/payments", paymentRoutes);
app.use("/maintenance-requests", maintenanceRoutes);

startScheduler();

app.listen(PORT, () => {
  console.log(`Keystead backend listening on port ${PORT}`);
});

export default app;
```

**/backend/src/middleware/validate.ts** — Generic Zod `validate(schema)` middleware, live.

**/backend/src/middleware/requireAuth.ts** — Verifies bearer token via `supabaseAdmin.auth.getUser()`, looks up matching Prisma user, attaches `req.user = { id, email, fullName, role }`. Uses `declare global { namespace Express { interface Request {...} } }` for type augmentation, with `/* eslint-disable @typescript-eslint/no-namespace */` / `/* eslint-enable */` wrapping the whole block (block-form disable required — `eslint-disable-next-line` didn't reliably suppress it). Tested: rejects missing/invalid tokens with 401, accepts valid ones.

**/backend/src/middleware/requireRole.ts** — `requireRole(...allowedRoles)` returns middleware checking `req.user.role` against the allowed list, 403 if not authenticated-appropriate. Tested live: landlord passes a landlord-only route (200), tenant correctly blocked (403 "Insufficient permissions for this action").

**/backend/src/middleware/requirePropertyAccess.ts** — live, tested (3.10.3). Checks `:propertyId`/`:id` route param against `Property.landlordId` (landlord) or an `ACTIVE` `PropertyManager` row (PM); 401/403/404 as appropriate.

**/backend/src/services/propertyAccessService.ts** — live (4.2.1). `userHasPropertyAccess(user, propertyId)`: shared boolean access check, mirrors `requirePropertyAccess`'s logic for routes not shaped as `:propertyId` (units, leases, payments, maintenance). Flagged as a minor duplication worth consolidating later.

**/backend/src/services/leaseService.ts** — live (4.4.1). Pure `validateLeaseTerms()` (rentDueDay range, rentAmount positivity, late-fee-type/amount consistency, date ordering, grace period), `isUnitAvailableForNewLease()` (DB-backed one-active-lease check), `computeDueDateForMonth()` (clamps day to month length, used by rent-charge job). Not yet wired into the create/update/renew lease controllers (they still do inline checks) — flagged as a follow-up, not yet done.

**/backend/src/services/leaseService.test.ts** — live (4.4.1). Vitest suite covering valid/invalid lease terms and `computeDueDateForMonth` edge cases (Feb clamping, leap years). All passing.

**/backend/src/services/stripeService.ts** — live (4.7.2, extended 4.7.4). Exports the `stripe` client (`STRIPE_SECRET_KEY`), `createPaymentIntent({ amountDollars, currency, paymentId, leaseId })` (dollars→cents conversion, `automatic_payment_methods` enabled, `metadata` links back to internal `paymentId`/`leaseId`), and `createRefund(paymentIntentId)` (used by 4.7.4's refund endpoint).

**/backend/src/jobs/generateRentCharges.ts** — live (4.5.1). For each `ACTIVE` lease, computes this month's due date via `computeDueDateForMonth`, creates a `PENDING` `RENT` `Payment` row if one doesn't already exist for that lease+dueDate (idempotent), skips leases outside their start/end window. Uses `method: "OTHER"` as a placeholder (flagged schema gap — `Payment.method` is non-nullable but no real method is known yet at auto-generation time). Runnable standalone via `npx tsx src/jobs/generateRentCharges.ts`.

**/backend/src/jobs/applyLateFees.ts** — live (4.6.1). Scans `PENDING` `RENT` payments on `ACTIVE` leases whose `dueDate + gracePeriodDays` has elapsed; skips leases with `lateFeeType: "NONE"`; computes a FLAT amount or PERCENT-of-rent fee and creates a `PENDING` `LATE_FEE` `Payment` row. Idempotency uses a `notes` marker (`"Late fee for payment {id}"`) rather than a real FK back to the source payment — flagged schema gap (no `relatedPaymentId` column exists yet). Runnable standalone via `npx tsx src/jobs/applyLateFees.ts`.

**/backend/src/jobs/scheduler.ts** — live (4.5.2, extended 4.6.2). `startScheduler()` registers `generateRentCharges` (`RENT_CHARGE_CRON`, default `"0 2 * * *"`) and `applyLateFees` (`LATE_FEE_CRON`, default `"10 2 * * *"` — 10 minutes after rent charges, so any charge created that tick isn't immediately flagged overdue) on separate node-cron schedules. Called once from `index.ts` on startup.

**/backend/src/lib/supabase.ts** — `supabaseAdmin` client, `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`, `autoRefreshToken: false`, `persistSession: false`.

**/backend/src/lib/prisma.ts** — Imports `PrismaClient` from `"../generated/prisma"` (folder root, NOT `/client` subpath — that's a 23-byte stub with `PrismaClient<never,...>` typing). `PrismaPg` adapter with `DATABASE_URL`.

**/backend/src/generated/prisma/** — gitignored, always import from folder root.

**/backend/src/controllers/authController.ts** — Full, consolidated, all exports present and tested live: `signup` (email_confirm: **false** — real verification gate now enforced), `login`, `logout` (revokes session via `supabaseAdmin.auth.admin.signOut`), `me`, `forgotPassword` (generic response regardless of match, to prevent enumeration), `resetPassword` (accepts any valid session token, not reset-specific), `acceptInvite` (activates invited PM/tenant accounts, flips `PropertyManager.status` to ACTIVE), `checkVerificationStatus`.

**/backend/src/routes/auth.ts** — All 8 routes mounted: signup, login, logout, GET /me (requireAuth), forgot-password, reset-password, accept-invite, GET /verify-email/status (requireAuth). Full consolidated version confirmed working after earlier incomplete-import issues were fixed.

**/backend/src/controllers/propertyController.ts** — live, full CRUD (4.1.1–4.1.3): `listProperties` (role-scoped: landlord sees owned, PM sees ACTIVE-assigned), `createProperty`, `updateProperty`, `deleteProperty` (blocked if any unit has an active lease), `archiveProperty` (sets `isArchived`), plus the pre-existing `inviteManager` (now behind `requirePropertyAccess` rather than a bare landlord-only inline check — allows active PMs to invite too, flagged as a deliberate behavior change from the original landlord-only version).

**/backend/src/routes/properties.ts** — live, full CRUD routes mounted at `/properties` in `index.ts`: GET /, POST / (Landlord), PATCH /:id, DELETE /:id, POST /:id/archive, POST /:id/invite-manager — all behind `requireAuth` (+`requirePropertyAccess` where scoped to an existing property).

**/backend/src/controllers/unitController.ts** — live (4.2.1). `listUnits` (query `propertyId`, access-checked via `userHasPropertyAccess`), `createUnit` (rejects duplicate `unitNumber` per property, 409), `updateUnit`, `deleteUnit` (blocked if unit has an active lease).

**/backend/src/routes/units.ts** — live, mounted at `/units` in `index.ts`: GET /, POST /, PATCH /:id, DELETE /:id, all behind `requireAuth`.

**/backend/src/controllers/leaseController.ts** — live, full lifecycle (4.3.1–4.3.5): `generateTenantInvite(email, fullName)` (plain async function, creates-or-reuses Supabase Auth + Prisma tenant user, invite email stubbed to console.log), `createLease` (checks unit access + no existing active lease + valid date range, flips unit to `OCCUPIED`), `userHasLeaseAccess` (internal helper: tenant sees own lease, landlord/PM checked via unit's property), `listLeases` (filterable by `propertyId`/`unitId`/`status`, role-scoped), `getLease`, `updateLease` (requires `auditNote` in body, landlord/PM only, logged via `console.log` pending a real audit_log table), `terminateLease` (active→TERMINATED, unit→VACANT), `renewLease` (transactional: old lease→EXPIRED, new lease created ACTIVE, pre-filled from prior with body overrides).

**/backend/src/routes/leases.ts** — live, mounted at `/leases` in `index.ts`: GET /, GET /:id, POST /, PATCH /:id, POST /:id/terminate, POST /:id/renew, all behind `requireAuth` (+role checks inline in controllers for tenant-exclusion on write actions).

**/backend/src/controllers/paymentController.ts** — live (4.7.1–4.7.4). Internal `userHasLeaseAccess` helper (same pattern as leaseController's). `createManualPayment` (Landlord/PM only, marks `COMPLETED` immediately, `recordedBy` set). `createStripePaymentIntent` (Tenant or Landlord/PM; reuses a supplied `PENDING` payment or creates one against the lease's `rentAmount`; stores the returned intent id back on the payment). `getPaymentsSummary` (aggregates `collected`/`overdue`/`expected` across the user's accessible leases, optional `propertyId`/`unitId` filters). `refundPayment` (Landlord/PM only; real Stripe refund via `createRefund` if the payment was Stripe-paid, otherwise a direct status flip to `REFUNDED` for cash/check, both append an audit note to `notes`).

**/backend/src/routes/payments.ts** — live (4.7.1–4.7.4). Default export mounted at `/payments` in `index.ts`: GET /summary, POST /:id/refund. Named export `leasePaymentsRouter` (`mergeParams: true`) mounted at `/leases/:leaseId/payments`: POST /manual, POST /stripe-intent.

**/backend/src/controllers/webhookController.ts** — live (4.8.1). `handleStripeWebhook` verifies the `Stripe-Signature` header against `STRIPE_WEBHOOK_SECRET` via `stripe.webhooks.constructEvent` (requires the raw request body, see index.ts wiring), then on `payment_intent.succeeded` sets the matching payment (by `stripePaymentIntentId`) to `COMPLETED` + `paidDate`, and on `payment_intent.payment_failed` sets it to `FAILED`. Other event types are logged and ignored (not an error). Processing errors return 500 (deliberately, not 200) so Stripe retries rather than silently swallowing bugs during dev.

**/backend/src/routes/webhooks.ts** — live (4.8.1). Mounted at `/webhooks` in `index.ts`, **before** `express.json()` and using `express.raw({ type: "application/json" })` instead — required for Stripe signature verification, which needs the exact raw byte body. POST /stripe → `handleStripeWebhook`.

**/backend/src/controllers/maintenanceController.ts** — live (4.9.1–4.9.3). Internal `userHasMaintenanceAccess` helper (tenant: own ticket only; landlord/PM: via unit's property). `createMaintenanceRequest` (tenant must have an `ACTIVE` lease on the unit; landlord/PM must supply `tenantId` and have property access). `listMaintenanceRequests` (role-scoped, filterable by `propertyId`/`unitId`/`status`). `updateMaintenanceStatus` (Landlord/PM only; auto-sets `resolvedAt` on `RESOLVED`/`CLOSED`, clears it if reopened). `assignMaintenanceRequest` (Landlord/PM only; sets `assignedTo`, bumps `OPEN`→`IN_PROGRESS`). `addMaintenancePhoto` / `addMaintenanceComment` (tenant or landlord/PM with access; photo upload/storage itself is out of scope here, `photoUrl` is expected pre-uploaded).

**/backend/src/routes/maintenance.ts** — live (4.9.1–4.9.3), mounted at `/maintenance-requests` in `index.ts`: GET /, POST /, PATCH /:id/status, POST /:id/assign, POST /:id/photos, POST /:id/comments — all behind `requireAuth`. `GET /:id` (single-ticket detail) not yet built, flagged as a gap.

**/backend/prisma/schema.prisma** — Full MVP+V2 schema, all 18 models, migrated live to Supabase. `datasource` block has no `url`/`directUrl` (lives in `prisma.config.ts` now).

**/backend/prisma/seed.ts** — Creates real Supabase Auth users first (`email_confirm: true` for seed data specifically — fine since these are fixed test accounts, distinct from the real signup flow), reuses their id for Prisma rows. 1 landlord, 3 tenants, 2 properties, 5 units, 3 leases, 3 payments. Imports `PrismaClient` from `"../src/generated/prisma"` (folder root).

**/backend/prisma/rls_policies.sql** — RLS enable + grants + landlord/tenant policies, applied via `npx prisma db execute --file prisma/rls_policies.sql` (never `migrate dev` — `auth.*` incompatible with shadow DB). Must be manually reapplied after any `prisma migrate reset`.

**/backend/prisma/add_id_defaults.sql** — `gen_random_uuid()::text` DB-level defaults on all `id` columns, same `db execute` / reset-caveat pattern as RLS.

**/backend/prisma/RLS_TEST_NOTES.md** — Full tenant (leases/payments/maintenance_requests) and landlord (properties/units) isolation test results, all passing, including a confirmed-rejected forged-tenant-id INSERT.

**/frontend/src/lib/supabase.ts** — `supabase` client using `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`. Now consumed by `AuthContext` (3.11.1).

**/frontend/src/contexts/auth-context.ts** — live (3.11.1, split out at the fast-refresh fix). Exports `AppUser` type and the `AuthContext` (React context object only — no components, satisfies Fast Refresh).

**/frontend/src/contexts/AuthContext.tsx** — live. `AuthProvider` component: tracks `session`/`user`/`loading` via `supabase.auth.getSession()` + `onAuthStateChange`, resolves `user` via `GET /auth/me`, exposes `login`/`logout`/`signup`.

**/frontend/src/hooks/useAuth.ts** — live. Reads `AuthContext`, throws if used outside `AuthProvider`.

**/frontend/src/components/ProtectedRoute.tsx** — live (3.12.1). Redirects to `/login` if unauthenticated or loading; optional `allowedRoles` prop for role-gating; tested against landlord/tenant/PM tokens.

**/frontend/src/pages/Login.tsx** — live, minimal stub (3.13.1). Email/password form, calls `useAuth().login()`, redirects by role (`tenant` → `/portal`, else → `/dashboard`). Known rough edge: redirect logic runs in the render body rather than a `useEffect`, works but not the cleanest pattern — flagged for cleanup during the real Phase 7 design pass.

**/frontend/src/main.tsx** — wraps app in `<BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>`.

**/frontend/src/App.tsx** — minimal route tree added ahead of schedule (prerequisite for 3.12.1/3.13.1): `/login` → `Login`, `/dashboard` → `ProtectedRoute` (landlord/PM) wrapping a placeholder, `/portal` → `ProtectedRoute` (tenant) wrapping a placeholder, `/` → placeholder. Still contains the Phase 1 `ThemeTestButton`. Full screen-by-screen build is Phase 7.

**/frontend/src/contexts/theme-context.ts** + **ThemeContext.tsx**, **/frontend/src/hooks/useTheme.ts** — unchanged from Phase 1.

**/shared/types/index.ts** — unchanged from Phase 1.

**Environment variables, `backend/.env`:** `DATABASE_URL` (pooled, 6543), `DIRECT_URL` (direct, 5432), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_URL` (added 3.6.1, `http://localhost:5173`), `PORT`, `RENT_CHARGE_CRON` (added 4.5.2, default `"0 2 * * *"`), `LATE_FEE_CRON` (added 4.6.2, default `"10 2 * * *"`), `STRIPE_SECRET_KEY` (added 4.7.2), `STRIPE_WEBHOOK_SECRET` (added 4.8.1).

**Environment variables, `frontend/.env`:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_BASE_URL` (added 3.11.1, default `http://localhost:4000`).

**Test accounts:**

- `landlord@keystead.test` / `password123` — owns Maple Court + Oak Ridge Apartments
- `tenant1@keystead.test` / `password123` — Maple Court 1A, $1500/mo
- `tenant2@keystead.test` / `password123` — Maple Court 1B, $1200/mo
- `tenant3@keystead.test` / `password123` — Oak Ridge 101, $1100/mo
- `landlord2@keystead.test` / `password123` — 0 properties, RLS isolation control account
- `newpm@keystead.test` / `realpassword123` — invited PM, accepted, ACTIVE on Maple Court
- `oyedepoabdulqayyum@gmail.com` / `newpassword456` — real email, used for password-reset flow testing (password was changed from `password123` during 3.6.2 testing)

**Verification status:** `npx tsc --noEmit` clean in both `/frontend` and `/backend`. All Phase 3 auth endpoints and Phase 4.1–4.9 property/unit/lease/rent-charge/payment/maintenance endpoints tested live via real HTTP calls (and, for `leaseService.ts`, Vitest unit tests), not just code review.

## 15. SESSION LOG

- 2026-07-26: Environment setup, project scaffolding, Tailwind/shadcn/dark-mode infra, folder structure, CORS, Zod smoke test — all of Phase 0 and Phase 1 complete.
- 2026-07-26: Full Prisma schema (18 models, MVP+V2) written and migrated live to Supabase; seed script created and run; RLS enabled and tested end-to-end on all tables with real cross-account API calls, including a confirmed-rejected forged-tenant-id INSERT — all of Phase 2 complete.
- 2026-07-26: 3.1.1–3.9.1 complete — Supabase Auth clients (backend service-role, frontend anon) wired; signup/login/logout/me/forgot-password/reset-password/invite-manager/tenant-invite-stub/accept-invite/email-verification-status all built and tested live via Postman against real Supabase Auth + Prisma.
  - 3.6.2 reset-password: worked around the email rate limit by using a normal login-issued token directly (Supabase doesn't distinguish "reset tokens" from regular session tokens) — fully validated the endpoint's logic (old password rejected, new password works) without depending on flaky dev-tier email delivery.
  - 3.7.1 invite-manager, 3.7.2 tenant-invite stub (compiles, not yet wired to a route — deferred to Phase 4 lease creation), 3.8.1 accept-invite (tested via the PM invited in 3.7.1, confirmed `PropertyManager.status` flips PENDING→ACTIVE).
  - 3.9.1 email verification status endpoint — and, critically, flipped `/auth/signup`'s `email_confirm` from `true` back to `false`, restoring the real verification gate (it had been set to `true` earlier purely to unblock RLS testing, which was explicitly flagged as a placeholder at the time). Confirmed the gate now correctly blocks login for unconfirmed accounts.
  - 3.10.1 requireAuth confirmed (already built for 3.5.1); 3.10.2 requireRole built and tested live (landlord 200, tenant 403).
  - Repeated file-completeness gaps: `authController.ts` and `routes/auth.ts` each needed a full-file consolidation partway through, since several individual subtask diffs (`resetPassword`, `acceptInvite`, `checkVerificationStatus` and their route wiring) were given as instructions but not fully saved/applied before moving to the next subtask. Also hit and fixed an ESLint `no-namespace` false-flag on `requireAuth.ts`'s Express type augmentation — `eslint-disable-next-line` didn't reliably suppress it; switched to a block-form `/* eslint-disable */`/`/* eslint-enable */` pair.
- 2026-07-26: 3.10.3/3.11.1/3.11.2 complete — `requirePropertyAccess` built with an initial enum-casing bug (`"active"` vs `"ACTIVE"`, corrected against the live schema dump); `AuthContext`/`useAuth` built, hit and fixed a Fast Refresh violation (context object and provider component must live in separate files — split into `auth-context.ts` + `AuthContext.tsx`, mirroring the existing `theme-context.ts` pattern) and an unused-`AuthProvider` lint error (resolved once `main.tsx` actually wired the provider in).
- 2026-07-26: 3.12.1/3.13.1 complete — `ProtectedRoute` built; minimal `Login` page built with role-based redirect. Discovered neither could function without a router mounted (App.tsx had no `react-router-dom` wiring yet from Phase 1) — added `BrowserRouter` + a minimal route tree ahead of schedule as a hard prerequisite, flagged rather than silently expanded. Phase 3 (Authentication System) now fully complete.
- 2026-07-26: 4.1.1–4.1.3 complete — full property CRUD (list/create/update/delete/archive) built and tested; `deleteProperty` blocks on any unit with an active lease. `inviteManager` route moved from a bare landlord-only inline check to `requirePropertyAccess` (deliberate behavior change: active PMs can now invite too, flagged to the user rather than silently changed).
- 2026-07-26: 4.2.1/4.3.1 complete — units CRUD built (new files, `propertyId`-scoped via query/body rather than route param, so a shared `propertyAccessService.ts` helper was extracted rather than reusing `requirePropertyAccess` directly); `POST /leases` built, wiring the pre-existing `generateTenantInvite()` stub into a real endpoint for the first time, blocks duplicate active leases per unit.
- 2026-07-26: 4.3.2–4.3.4 complete — `GET /leases` (list, filterable, role-scoped) and `GET /leases/:id` (detail), `PATCH /leases/:id` (requires `auditNote`, logged pending a real audit_log table — flagged as a schema gap rather than silently inventing a table), `POST /leases/:id/terminate` (frees unit to VACANT). Hit a real deployment issue immediately after: `git push` failed with "no upstream branch" on this repo's first push of the session — resolved via `git push --set-upstream origin main`.
- 2026-07-26: 4.3.5/4.4.1 complete — `POST /leases/:id/renew` built (transactional: old lease → EXPIRED, new lease created ACTIVE, pre-filled from prior with overrides); `leaseService.ts` extracted as a pure validation module (`validateLeaseTerms`, `isUnitAvailableForNewLease`, `computeDueDateForMonth`) with a new Vitest suite — Vitest itself had to be added to the project (not previously configured). Not yet wired into the existing lease controllers, flagged as a follow-up.
- 2026-07-26: 4.5.1/4.5.2 complete — `generateRentCharges` job built (idempotent, skips leases outside their date window) and scheduled via `node-cron` (`scheduler.ts`, `RENT_CHARGE_CRON` env var, wired into `index.ts` startup). Flagged a real schema gap: `Payment.method` is non-nullable but no real method exists yet at auto-generation time — worked around with `method: "OTHER"` as a placeholder, not silently resolved.
- 2026-07-26: 4.6.1/4.6.2 complete — `applyLateFees` job built (scans overdue `PENDING` `RENT` payments past grace period, creates `LATE_FEE` payments for FLAT/PERCENT lease configs, idempotent via a `notes` marker since no `relatedPaymentId` FK exists yet — flagged as a schema gap, same pattern as `Payment.method`); wired into `scheduler.ts` on its own cron schedule (`LATE_FEE_CRON`, 10 minutes after rent charges to avoid same-tick false positives).
- 2026-07-26: 4.7.1–4.7.3 complete — manual payment recording (`POST /leases/:leaseId/payments/manual`, Landlord/PM only, marks `COMPLETED` immediately), Stripe Payment Intent creation (`POST /leases/:leaseId/payments/stripe-intent`, `stripeService.ts` created, `stripe` npm package added), and payment summary aggregation (`GET /payments/summary`, role-scoped collected/overdue/expected) all built. Reused the `userHasLeaseAccess` access pattern from `leaseController.ts` rather than duplicating logic from scratch.
- 2026-07-26: 4.7.4/4.8.1 complete — refund endpoint (`POST /payments/:id/refund`, real Stripe refund for Stripe-paid payments via a new `createRefund` helper, direct status flip for cash/check) and the Stripe webhook handler (`POST /webhooks/stripe`, signature-verified via `stripe.webhooks.constructEvent`, reconciles `COMPLETED`/`FAILED` status on `payment_intent.succeeded`/`payment_intent.payment_failed`) both built. Had to restructure `index.ts` middleware order — the webhook route needs `express.raw()` mounted before the global `express.json()`, flagged explicitly rather than silently reordered.
- 2026-07-26: 4.9.1–4.9.3 complete — full maintenance ticket backend built: create (tenant on own active lease's unit, or landlord/PM on tenant's behalf), list (role-scoped, filterable), status update (auto `resolvedAt` handling), assign, photos, comments. New `userHasMaintenanceAccess` helper mirrors the lease/payment access-check pattern. Noted `GET /maintenance-requests/:id` (single-ticket detail) was not explicitly in this batch's scope and is not yet built — flagged as a gap for a future subtask or Phase 4.9 cleanup pass.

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
- **React Context + Fast Refresh:** a file that exports both a React context object and a provider component (or any non-component) breaks Fast Refresh. Split into a plain context file (e.g. `auth-context.ts`) and a component-only file (e.g. `AuthContext.tsx`) — same pattern already used for `theme-context.ts`/`ThemeContext.tsx`.
- **Instruction-to-file-save gaps recurred multiple times this session** (`lib/supabase.ts`, `routes/auth.ts`, `controllers/authController.ts` all needed re-creation or full-file consolidation after partial/missed saves). When a controller or routes file has accumulated several incremental additions across subtasks, doing a full-file review/rewrite periodically (as done for `authController.ts`, `routes/auth.ts`, and `leaseController.ts` this session) catches drift that diff-by-diff instructions can miss.
- **1.9.2 verification gap:** resolved, 2.10.1 is the real connectivity proof.
- **Project dump upload:** an earlier "project dump" file arrived empty on Claude's end — re-upload if it had data not otherwise captured in this session log. (Resolved 2026-07-26: a full, populated `PROJECT_DUMP.txt` was successfully uploaded and used to verify exact Prisma field names/enum casing for 4.1–4.5 work.)
- **First `git push` of the session had no upstream branch set** — `git push --set-upstream origin main` required once; plain `git push` works thereafter. Worth checking early in any brand-new clone/session.
- **`Payment.method` is non-nullable but rent charges and late fees are auto-generated before any payment method is known** (4.5.1, 4.6.1) — currently worked around with `method: "OTHER"` as a placeholder, overwritten once a real payment is recorded. Consider making `method` nullable in a future migration for a cleaner model; not yet decided.
- **`leaseService.ts`'s pure validation functions are not yet wired into `createLease`/`updateLease`/`renewLease`** — those controllers still do their own inline checks (which are correct and tested), but now duplicate logic that also lives in `leaseService.ts`. Consolidating is a candidate for the Phase 14 performance/cleanup pass, or sooner if it starts causing drift.
- **`applyLateFees`'s idempotency relies on a `notes` string marker**, not a real foreign key, because `Payment` has no `relatedPaymentId`/`sourcePaymentId` column linking a `LATE_FEE` row back to the `RENT` row it was charged against. Works correctly today but is fragile if `notes` is ever edited or repurposed — same category of schema gap as `Payment.method`, flagged rather than silently patched around further.
- **`Login.tsx`'s post-login redirect runs in the render body, not a `useEffect`** — works, but is a known rough edge flagged for cleanup during the real Phase 7 design pass on that screen.
- **Minimal React Router wiring (`BrowserRouter`, `/login`/`/dashboard`/`/portal`/`/` routes) was added ahead of schedule** during 3.12.1/3.13.1, since `ProtectedRoute` and the login redirect had no router to function with. The full route tree per Section 5's `routes/` folder plan (`publicRoutes`, `landlordRoutes`, `tenantRoutes`) is still Phase 5 work.
- **Stripe webhook route ordering is load-bearing:** `/webhooks` must be mounted with `express.raw()` **before** the global `app.use(express.json())` call in `index.ts`, or `stripe.webhooks.constructEvent`'s signature check will fail against an already-parsed (and re-serialized) body. Don't reorder `index.ts` without preserving this.
- **`GET /maintenance-requests/:id` (single-ticket detail endpoint) was not built during 4.9.1–4.9.3`** — the checklist's Section 7 API list included it, but the granular subtask list (4.9.1–4.9.3) never explicitly called it out. Flagged as a gap; add as a follow-up subtask before Phase 7 needs it for the maintenance detail screen.
- **Stripe test-mode only so far:** `STRIPE_SECRET_KEY`/`STRIPE_WEBHOOK_SECRET` in `backend/.env` are Stripe test keys; switching to live keys is explicitly Phase 16 (16.7.1), not before.