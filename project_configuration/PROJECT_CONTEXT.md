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

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1,
0.10.1, 1.1.1–1.14.1 (all), 2.1.1–2.13.1 (all), 3.1.1, 3.1.2, 3.2.1, 3.3.1, 3.4.1, 3.5.1,
3.6.1, 3.6.2, 3.7.1, 3.7.2, 3.8.1, 3.9.1, 3.10.1, 3.10.2, 3.10.3, 3.11.1, 3.11.2, 3.12.1,
3.13.1, 4.1.1, 4.1.2, 4.1.3, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.4.1, 4.5.1, 4.5.2,
4.6.1, 4.6.2, 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.8.1, 4.9.1, 4.9.2, 4.9.3, 4.10.1, 4.10.2, 4.11.1,
4.11.2, 4.12.1, 4.13.1, 4.14.1, 4.15.1, 4.16.1, 4.16.2, 4.17.1, 4.17.2, 4.18.1, 4.19.1,
4.20.1, 4.20.2, 4.20.3, 4.20.4, 4.20.5, 5.1.1

Current subtask:
ID: 5.1.2
Title: Set up route tree (landlord/PM)
Goal: Configure routes for /dashboard, /properties, /leases, /payments, /maintenance,
/tenants, /team, /reports, /settings/\* — each path renders a placeholder inside
ProtectedRoute
Files involved: /frontend/src/routes/landlordRoutes.tsx
Dependency: 5.1.1 (done), 3.12.1 (done)

Next subtask:
ID: 5.1.3
Title: Set up route tree (tenant portal)
Goal: Configure routes for /portal and sub-routes (lease, payments, maintenance,
settings) — each path renders a placeholder inside ProtectedRoute with tenant role
check
Files involved: /frontend/src/routes/tenantRoutes.tsx
Dependency: 5.1.2

## 14. ACTIVE CODEBASE

[Everything previously listed remains unchanged and live. New/changed this session:]

/backend/src/controllers/paymentController.ts — corrected + extended (4.15.1).
Added resolveAccessibleLeaseIds, a shared helper factored out of
getPaymentsSummary's scoping logic so exportPaymentsCsv scopes identically rather
than risking the CSV leaking rows the summary hides. exportPaymentsCsv (GET
/payments/export?propertyId=&unitId=) streams a CSV of the accessible payment
ledger — one row per payment, newest-due-first, with a csvEscape helper for
values that could contain a comma/quote/newline (tenant name, notes). All prior
4.7.x/4.16.x functions unchanged.

/backend/src/controllers/reportController.ts — bugfix this session. The
Map<string, {...}> generic type arguments had been dropped somewhere in
copy/paste (rendered as bare `new Map string, {...} >()`), which TS parsed as
"string" being used as a value — fixed by pulling the bucket shape into a named
Bucket type and writing `new Map<string, Bucket>()` correctly. No logic changed.

/backend/src/services/storageService.ts — extended (4.17.2). Added
uploadBuffer(bucket, path, data, contentType) — server-side upload of
in-process-generated bytes (e.g. a pdf-lib PDF), distinct from the existing
client-upload-oriented createSignedUploadUrl; upsert: true so regenerating a
lease's PDF at the same path is idempotent. Added createSignedDownloadUrl(bucket,
path, expiresInSeconds=3600) for serving private-bucket objects back to
authorized callers without making the bucket public.

/backend/src/controllers/leaseController.ts — extended (4.17.2). New internal
generateAndStoreLeaseDocument(leaseId) helper: loads lease+tenant+unit+property
details, calls generateLeasePdf (4.17.1), uploads the result to the private
lease-documents bucket at `${leaseId}.pdf` via uploadBuffer, and persists the
storage path on Lease.leaseDocumentUrl. Wrapped in try/catch — a PDF/storage
failure never blocks the lease action itself. Wired into: createLease (awaited,
so the response reflects leaseDocumentUrl on success), renewLease (new lease gets
its own PDF), and updateLease (fire-and-forget regeneration whenever any term
field changes, so the stored PDF doesn't go stale against the DB record). New
getLeaseDocument (GET /leases/:id/document) — returns a signed download URL;
regenerates on demand if leaseDocumentUrl is missing (e.g. pre-4.17.2 leases, or
an original generation attempt that failed and was swallowed) rather than
404ing.
NOTE ON NAMING: leaseDocumentUrl stores a Storage _path_, not a fetchable URL —
the bucket is private. Flagged as a minor name/contents mismatch in Known
Issues, kept the existing schema field name rather than renaming it.

/backend/src/controllers/listingController.ts — extended (4.20.2). New
getPublicListing (GET /public/listings/:id, no auth) — only returns
isPublished listings; unpublished and nonexistent ids both 404 identically so
draft-listing existence isn't leaked. New submitListingLead (POST
/public/listings/:id/leads, no auth) — same 404 behavior, creates a ListingLead
row. New getListingLeads (GET /listings/:id/leads, Landlord/PM with property
access) — was in Section 7 but not itemized in the 4.20.x checklist entries;
included as the natural read-side counterpart to the lead-capture endpoint.

/backend/src/routes/listings.ts — extended (4.20.2). Default export unchanged
(create/update/publish/unpublish, now also GET /:id/leads, all behind
requireAuth). New named export publicListingsRouter, mounted at
/public/listings in index.ts, no auth: GET /:id, POST /:id/leads.

/backend/src/controllers/applicationController.ts — new (4.20.3, V2).
NO DEDICATED TOKEN TABLE EXISTS — Section 7 calls for a "tokenized apply link"
but the schema has no rental_application_link table/column; following the same
pattern flagged for listings creation, the unit's own id is used directly as the
"token." Flagged explicitly as NOT equivalent to a real single-use/expiring
token — a schema gap, not silently treated as equal security.
generateApplicationLink (POST /applications/generate-link, body: unitId,
Landlord/PM with property access — deviates from Section 7's literal POST
/units/:unitId/application-link for the same units.ts-unavailable reason as
listings). getPublicApplication / submitApplication (GET+POST
/public/apply/:token, no auth). listApplications (GET /applications?status=&
unitId=, Landlord/PM, scoped via property access). updateApplicationStatus
(PATCH /applications/:id/status, APPROVED/REJECTED only, sets reviewedBy).
convertApplicationToLease (POST /applications/:id/convert-to-lease,
Landlord/PM, application must be APPROVED) — reuses generateTenantInvite
(imported from leaseController) then creates a Lease exactly like createLease
does, including its own lease-PDF generation (duplicated inline here rather than
importing leaseController's private helper, to avoid inter-controller coupling
— same flagged-duplication category as the access-check helpers elsewhere).
NOTE: ApplicationStatus has no CONVERTED value (PENDING/APPROVED/REJECTED
only) — the application row stays APPROVED after conversion; flagged as a
schema gap rather than overloading REJECTED or inventing an unmigrated enum
value.

/backend/src/routes/applications.ts — new (4.20.3). Default export mounted at
/applications: POST /generate-link, GET /, PATCH /:id/status, POST
/:id/convert-to-lease — all behind requireAuth. Named export
publicApplicationsRouter mounted at /public/apply, no auth: GET /:token, POST
/:token.

/backend/src/controllers/vendorController.ts — new (4.20.4, V2). Landlord-only
throughout (Section 9 confirms vendors are a private contact list, not a
marketplace — no PM/tenant visibility unlike most other resources). listVendors,
createVendor, updateVendor, deleteVendor — all scoped to
Vendor.landlordId === user.id, 404 (not 403) if a landlord tries to touch
another landlord's vendor, to avoid confirming its existence.

/backend/src/routes/vendors.ts — new (4.20.4), mounted at /vendors in
index.ts: GET /, POST /, PATCH /:id, DELETE /:id — all behind requireAuth.

/backend/src/controllers/messageController.ts — new (4.20.5, V2). Internal
userHasLeaseAccess helper (same shape as leaseController's/paymentController's —
same flagged duplication category). listMessages / createMessage (GET+POST
/leases/:leaseId/messages, tenant on own lease or landlord/PM with property
access). markMessageRead (PATCH /messages/:id/read, idempotent — re-marking an
already-read message doesn't overwrite readAt; either party on the lease can
mark any message in it read, not restricted to "the other side").

/backend/src/routes/messages.ts — new (4.20.5). Default export mounted at
/messages: PATCH /:id/read, behind requireAuth. Named export
leaseMessagesRouter (mergeParams: true) mounted at /leases/:leaseId/messages:
GET /, POST /.

/backend/src/index.ts — full current content (updated 4.20.2–4.20.5 — mounts
/public/listings, /applications, /public/apply, /vendors, /messages,
/leases/:leaseId/messages):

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
import notificationRoutes from "./routes/notifications";
import dashboardRoutes from "./routes/dashboard";
import tenantRoutes from "./routes/tenants";
import teamRoutes from "./routes/team";
import reportRoutes from "./routes/reports";
import uploadRoutes from "./routes/uploads";
import listingRoutes, { publicListingsRouter } from "./routes/listings";
import applicationRoutes, { publicApplicationsRouter } from "./routes/applications";
import vendorRoutes from "./routes/vendors";
import messageRoutes, { leaseMessagesRouter } from "./routes/messages";
import { startScheduler } from "./jobs/scheduler";
import { authRateLimit, paymentsRateLimit } from "./middleware/rateLimit";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
"http://localhost:5173",
];

app.use(
cors({
origin: allowedOrigins,
credentials: true,
}),
);

app.use("/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

app.use(express.json());

app.use("/auth", authRateLimit, authRoutes);
app.use("/properties", propertyRoutes);

app.get("/health", (\_req, res) => {
res.json({ status: "ok" });
});

app.use("/units", unitRoutes);
app.use("/leases", leaseRoutes);
app.use("/leases/:leaseId/payments", paymentsRateLimit, leasePaymentsRouter);
app.use("/leases/:leaseId/messages", leaseMessagesRouter);
app.use("/payments", paymentsRateLimit, paymentRoutes);
app.use("/maintenance-requests", maintenanceRoutes);
app.use("/notifications", notificationRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/tenants", tenantRoutes);
app.use("/team", teamRoutes);
app.use("/reports", reportRoutes);
app.use("/uploads", uploadRoutes);
app.use("/listings", listingRoutes);
app.use("/public/listings", publicListingsRouter);
app.use("/applications", applicationRoutes);
app.use("/public/apply", publicApplicationsRouter);
app.use("/vendors", vendorRoutes);
app.use("/messages", messageRoutes);

startScheduler();

app.listen(PORT, () => {
console.log(`Keystead backend listening on port ${PORT}`);
});

app.use(errorHandler);

export default app;

/frontend/src/routes/publicRoutes.tsx — new (5.1.1). Exports PublicRoutes(), a
function (called as {PublicRoutes()}, not rendered as a JSX element — react-
router's createRoutesFromChildren only recognizes literal <Route>/<Fragment>
children, not custom components) returning <Route> elements for /, /signup,
/login (real Login component), /forgot-password, /reset-password, /verify-
email, /accept-invite. All but /login are inline Placeholder components — real
screens for those are Phase 7 work; this subtask's scope was just making each
path resolve with no console errors.

/frontend/src/App.tsx — updated (5.1.1). Public routes now sourced from
{PublicRoutes()} instead of being inlined; /dashboard, /portal,
ThemeTestButton, and the ProtectedRoute wrapping are all unchanged from the
existing file (pulled from PROJECT_DUMP.txt this session to edit safely, since
it does exist in the repo — earlier session notes describing it as
"placeholder ahead of schedule" undersold that the actual file was already
capturable).

Environment variables, backend/.env: no new vars this session. FRONTEND_URL
(already present since 3.6.1) is now also read by applicationController.ts's
generateApplicationLink to build the public apply link.

Verification status: 4.20.2–4.20.5 and 5.1.1 have not yet been run through
tsc/live HTTP tests or a browser check by Claude in this response — run the
test checklist below before committing. The reportController.ts Map<> fix and
the 4.15.1/4.17.2 code from the prior session also still need their own
tsc/live-test pass if that wasn't done yet.

## 15. SESSION LOG

[...prior entries unchanged...]

- 2026-07-26: Delivered 4.15.1 (CSV export) and 4.17.2 (lease PDF wiring) after
  the user supplied paymentController.ts and leaseController.ts's actual
  content from PROJECT_DUMP.txt (previously blocked — those files existed in
  the dump the whole time but hadn't been located/extracted from it yet).
  Also fixed a real TS parsing error in reportController.ts: the
  `new Map<string, {...}>()` generic type arguments had been dropped in
  transit (rendered as a bare `new Map string, {...} >()`), which TS parsed
  as "string" being used as a value rather than a type — fixed by naming the
  bucket shape as a Bucket type and writing the generic correctly.

- 2026-07-26: 4.20.2 (public listings + leads), 4.20.3 (applications V2),
  4.20.4 (vendors V2), 4.20.5 (messaging V2), and 5.1.1 (frontend public/auth
  route tree) all complete. Notable flagged deviations/gaps carried into this
  batch: applications' "tokenized" apply link uses the unit's own id as the
  token (no dedicated token table in the schema — NOT equivalent security to
  a real single-use/expiring token); application-link generation lives at
  POST /applications/generate-link rather than Section 7's literal
  POST /units/:unitId/application-link (units.ts still unavailable this
  session, same reasoning as the earlier listings-creation deviation);
  ApplicationStatus has no CONVERTED value, so a converted application stays
  APPROVED. For 5.1.1, App.tsx and main.tsx turned out to already exist in
  PROJECT_DUMP.txt (contrary to an earlier session note implying only a
  "placeholder ahead of schedule" existed) — pulled and edited directly
  rather than guessing at a rebuild, per the no-partial-diffs/no-guessing
  rule.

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

- **Rental application "tokenized" link is not a real token**: the unit's
  own UUID is reused as the public apply-link identifier, because no
  dedicated token table/column exists in the schema. This means the "link"
  is exactly as guessable/permanent as the unit id itself — no expiry, no
  single-use, no revocation. If real link security is needed (e.g. to stop
  an old apply-link from working indefinitely after a unit is re-listed),
  a proper rental_application_link table with its own token, expiry, and
  revoked-at columns is a real follow-up, not a copy-paste fix.

- **ApplicationStatus has no CONVERTED value**: converting an approved
  application to a lease (convertApplicationToLease) leaves the
  RentalApplication row's status as APPROVED — there's no way to
  distinguish "approved and converted" from "approved, not yet converted"
  by querying applications alone (you'd need to check whether a Lease
  exists for that unit/tenant separately). Consider adding a CONVERTED enum
  value and a convertedAt column in a future migration.

- **Listing/application creation routes deviate from Section 7's literal
  paths**: POST /listings (body: unitId) instead of POST
  /units/:unitId/listing; POST /applications/generate-link (body: unitId)
  instead of POST /units/:unitId/application-link. Both because units.ts's
  current file content has never been supplied to Claude this project,
  so adding routes to it directly would risk silently overwriting real
  logic. Reconcile once units.ts is available — either move these routes
  under it, or update Section 7's documented paths to match reality.

- **Public lead-capture and application-submission endpoints have no rate
  limiting**: POST /public/listings/:id/leads and POST /public/apply/:token
  are both unauthenticated and currently ungated — same category of
  concern the existing authRateLimit/paymentsRateLimit address elsewhere.
  Worth adding a lightweight limiter if either becomes a spam vector.

- **leaseDocumentUrl stores a Storage path, not a fetchable URL**: the
  lease-documents bucket is private, so the field's contents (e.g.
  "abc123.pdf") aren't directly usable without going through
  getLeaseDocument/createSignedDownloadUrl. Field name kept as-is from the
  schema rather than renamed, but flagged since "Url" in the name is
  technically inaccurate.

- **App.tsx/main.tsx existed in PROJECT_DUMP.txt all along**: an earlier
  session log entry (3.12.1/3.13.1) described the router wiring as being
  "added ahead of schedule" as if freshly created — in fact the full,
  real file content was present in PROJECT_DUMP.txt from very early in
  this project and could have been pulled directly rather than
  reconstructed from prose descriptions. Worth double-checking
  PROJECT_DUMP.txt directly (grep for `FILE: <path>` markers) before
  assuming a file is "not available" in future sessions — several earlier
  blocks in this project (paymentController.ts, leaseController.ts, and
  now App.tsx/main.tsx) turned out to already be in the dump.

━━━ END OF PROJECT_CONTEXT.md ━━━
