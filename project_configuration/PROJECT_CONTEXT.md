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
│ │ │ ├── ui/ # shadcn (Base UI/Vega) button.tsx, input.tsx, select.tsx, dialog.tsx (live) + Button.tsx, Textarea.tsx, FormField.tsx, Modal.tsx, Toast.tsx, Badge.tsx, Card.tsx, Table.tsx (all live) + ThemeToggle, Skeleton, AnimatedModal (pending)
│ │ │ ├── layout/ # SideNavBar.tsx, TopNavBar.tsx, TenantBottomTabBar.tsx, TenantTopNav.tsx (all live) + PageTransition, NotificationsPanel (pending)
│ │ │ ├── modals/ # RecordPaymentModal, InviteManagerModal, AddVendorModal (pending)
│ │ │ └── onboarding/ # StepProperty, StepUnit, StepInvite (pending)
│ │ ├── pages/ # One file per screen (Landing, Login (live, stub), Signup, LandlordDashboard, PropertyDetail, LeaseDetail, TenantDashboard, MakePayment, etc.)
│ │ ├── layouts/ # LandlordLayout.tsx (live), TenantLayout.tsx (live)
│ │ ├── routes/ # publicRoutes.tsx (live, extended 5.1.4), landlordRoutes.tsx (live), tenantRoutes.tsx (live)
│ │ ├── hooks/
│ │ │ ├── queries/ # useProperties, useUnits, useLeases, usePayments, useMaintenanceRequests (pending)
│ │ │ ├── useAuth.ts (live), useTheme.ts (live), useToast.ts (live), useMediaQuery.ts (pending)
│ │ │ └── useRealtimeNotifications.ts, useRealtimeComments.ts (V2)
│ │ ├── contexts/ # auth-context.ts + AuthContext.tsx (live), theme-context.ts + ThemeContext.tsx (live), toast-context.ts + ToastContext.tsx (live, not yet globally wired — 5.8.1)
│ │ ├── components/ProtectedRoute.tsx (live)
│ │ ├── lib/
│ │ │ ├── api/ # properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, auth.ts, reports.ts, uploads.ts (pending)
│ │ │ ├── validation/ # authSchemas.ts, propertySchemas.ts, leaseSchemas.ts (Zod, mirrors backend) (pending)
│ │ │ ├── apiClient.ts (pending), queryClient.ts (live), motionVariants.ts (pending), supabase.ts (live), utils.ts (live, `cn()`)
│ │ └── styles/ # index.css (Tailwind v4 @theme + design tokens, live)
│ ├── vite.config.ts
│ └── .env.example
├── /backend # Node + Express + TS REST API
│ ├── /src
│ │ ├── routes/ # auth.ts (live, full), properties.ts (live, full CRUD + invite), units.ts (live), leases.ts (live, full lifecycle), payments.ts (live, manual/stripe-intent/summary/refund), maintenance.ts (live, full), webhooks.ts (live, Stripe), notifications.ts, tenants.ts, team.ts, uploads.ts, listings.ts (V2), applications.ts (V2), vendors.ts (V2), messages.ts (V2)
│ │ ├── controllers/ # authController.ts (live, full), propertyController.ts (live, full CRUD), unitController.ts (live), leaseController.ts (live, full lifecycle: create/list/detail/update/terminate/renew), paymentController.ts (live: manual, stripe-intent, summary, refund, CSV export), webhookController.ts (live), maintenanceController.ts (live: create/list/status/assign/photos/comments), listingController.ts (live, V2), applicationController.ts (live, V2), vendorController.ts (live, V2), messageController.ts (live, V2), one per remaining route file above
│ │ ├── services/ # propertyAccessService.ts (live), leaseService.ts (live, pure validation + Vitest tests), stripeService.ts (live: createPaymentIntent, createRefund), storageService.ts (live: createSignedUploadUrl, uploadBuffer, createSignedDownloadUrl), pdfService.ts (live), notificationService.ts
│ │ ├── middleware/ # validate.ts (live), requireAuth.ts (live), requireRole.ts (live), requirePropertyAccess.ts (live), rateLimit.ts (live), errorHandler.ts (live)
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

**Payments (live and tested through 4.7.4, CSV export live 4.15.1):** GET /leases/:leaseId/payments · POST /leases/:leaseId/payments/manual (Landlord/PM) · POST /leases/:leaseId/payments/stripe-intent (Tenant, or Landlord/PM on tenant's behalf) · GET /payments/summary (Landlord/PM/Tenant, scoped) · GET /payments/export?propertyId=&unitId= (Landlord/PM/Tenant, scoped, streams CSV) · POST /payments/:id/refund (Landlord/PM — real Stripe refund if Stripe-paid, direct status flip for cash/check) · POST /webhooks/stripe (Stripe signature, live — reconciles payment status on `payment_intent.succeeded`/`payment_intent.payment_failed`)

**Expenses (V2):** GET /properties/:propertyId/expenses (Landlord) · POST /properties/:propertyId/expenses (Landlord) · DELETE /expenses/:id (Landlord)

**Maintenance (live and tested through 4.9.3):** GET /maintenance-requests?propertyId=&unitId=&status= (role-scoped) · POST /maintenance-requests (Tenant on own active lease's unit, or Landlord/PM on tenant's behalf with `tenantId`) · PATCH /maintenance-requests/:id/status (Landlord/PM, auto-sets/clears `resolvedAt`) · POST /maintenance-requests/:id/assign (Landlord/PM) · POST /maintenance-requests/:id/photos (Tenant/Landlord/PM with access) · POST /maintenance-requests/:id/comments (Tenant/Landlord/PM with access) · GET /maintenance-requests/:id (not yet built — flagged as a gap, see Known Issues)

**Vendors (V2, live 4.20.4):** GET /vendors (Landlord) · POST /vendors (Landlord) · PATCH /vendors/:id (Landlord) · DELETE /vendors/:id (Landlord)

**Messaging (V2, live 4.20.5):** GET /leases/:leaseId/messages · POST /leases/:leaseId/messages · PATCH /messages/:id/read

**Notifications:** GET /notifications · PATCH /notifications/:id/read · PATCH /notifications/read-all

**Dashboard:** GET /dashboard/landlord · GET /dashboard/tenant

**Background jobs (not routes, but relevant to API behavior):** `generateRentCharges` — creates a `PENDING` RENT `Payment` row per ACTIVE lease each month on `rent_due_day`, run via node-cron daily at 02:00 (configurable, `RENT_CHARGE_CRON`), idempotent. `applyLateFees` — creates a `PENDING` LATE_FEE `Payment` row per overdue RENT payment once its grace period elapses (FLAT or PERCENT-of-rent amount per lease config), idempotent via a `notes` marker referencing the source payment id, run via node-cron daily at 02:10 (configurable, `LATE_FEE_CRON`).

## 8. ALL SCREENS

**Public:** `/` Landing — marketing entry, drives to signup/login. Responsive: nav collapses to hamburger on mobile. · `*` 404 — catch-all, "Go to Dashboard/Home" CTA (currently a Placeholder in publicRoutes.tsx, real screen 5.7.1/7.2.1). · 500 error boundary page — "Try Again" / "Go to Dashboard" (pending, 5.7.2/7.2.1).

**Auth:** `/signup` Sign Up (landlord, Placeholder). `/login` Log In (live, minimal stub — role-based redirect working, full design pass pending Phase 7). `/forgot-password` request reset link (Placeholder). `/reset-password?token=` set new password (Placeholder). `/verify-email` prompt to confirm email, resend with 60s cooldown (Placeholder). `/accept-invite?token=` tenant/PM activates account (Placeholder).

**Onboarding:** `/onboarding` 3-step wizard (Add Property → Add Unit → Invite Tenant), skippable (pending, Phase 7).

**Landlord/PM app** (shared shell live: `LandlordLayout` = `SideNavBar` + `TopNavBar`, desktop only so far — mobile drawer/bottom-nav is Phase 5.11/5.12 or Phase 13 audit work): `/dashboard` portfolio overview (occupancy, income, tickets, expiring leases) — currently a placeholder behind ProtectedRoute+LandlordLayout. `/properties`, `/properties/new`, `/properties/:id/edit`, `/properties/:id` — all placeholders behind the shell. `/units/:id` placeholder. `/leases`, `/leases/new`, `/leases/:id` — placeholders. `/payments` placeholder. `/maintenance`, `/maintenance/:id` — placeholders. `/tenants`, `/tenants/:id` — placeholders. `/team` placeholder (Landlord only, not yet role-gated beyond page level). `/reports` placeholder. `/settings/profile`, `/settings/notifications`, `/settings/billing` — placeholders. Notifications bell dropdown UI live in `TopNavBar` (static, not wired to real notifications yet).

**Tenant Portal** (shared shell live: `TenantLayout` = `TenantTopNav` (desktop) + `TenantBottomTabBar` (mobile)): `/portal` dashboard — currently a placeholder behind ProtectedRoute+TenantLayout. `/portal/lease`, `/portal/payments`, `/portal/payments/pay`, `/portal/maintenance`, `/portal/maintenance/new`, `/portal/maintenance/:id`, `/portal/settings` — all placeholders behind the shell.

**Messaging (V2):** `/messages`, `/portal/messages` inbox · `/messages/:leaseId` thread. (Backend live 4.20.5; no frontend screens yet.)

**Listings/Applications/Vendors (V2, Landlord + Public):** `/units/:unitId/listing` create/edit · `/listings/:id` public page + lead form (Public) · `/properties/:id/leads` review leads · `/apply/:token` public application form (Public, Placeholder route live) · `/applications`, `/applications/:id` review/approve/convert · `/vendors` contact directory. (Backend live 4.20.1–4.20.4; `/listings/:id` and `/apply/:token` placeholder routes live at 5.1.4, no real screens yet.)

Total: 47 screens (see NAVIGATION MAP in `_user_flows_and_screens.md` for full route tree).

## 9. COMPLETE FEATURE LIST SUMMARY

- **Auth & Account:** email/password signup+verification, login/logout, invite-based accounts (tenant/PM) with resend/revoke, forgot/reset password, profile + notification-preference settings, account deactivation. Signup, login, logout, /me, forgot/reset password, accept-invite, and email-verification-status endpoints all built and tested working end-to-end against Supabase Auth. Real email-confirmation gate is now correctly enforced (`email_confirm: false` on signup) — actual email delivery is currently unreliable pending Resend integration (Phase 10), see Known Issues. Frontend `AuthContext`/`useAuth`/`ProtectedRoute`/role-based login redirect all live and tested; `ProtectedRoute` is a **named export**, takes `{ children, allowedRoles?: AppUser["role"][] }`, redirects to `/login` on no-user or role mismatch. `AppUser` fields: `id`, `email`, `fullName` (not `full_name`), `role`. (OAuth, 2FA, session mgmt, avatar upload, account deletion, email change deferred to V2.)
- **Properties/Units:** Full CRUD live and tested — list/create/update/delete (blocked if active leases)/archive, invite-manager. `requirePropertyAccess` middleware enforces landlord-owner-or-active-PM scoping server-side. Public listings + lead capture deferred to V2.
- **Leases:** Full lifecycle live and tested — create (wires `generateTenantInvite()`), list (filterable by property/unit/status, scoped by role), detail, update (requires audit note, logged server-side pending a real audit_log table), terminate (frees unit to VACANT), renew (old lease → EXPIRED, new ACTIVE lease created, one-active-per-unit preserved). Lease validation logic extracted into `leaseService.ts` (pure functions, Vitest-tested) for reuse by rent/late-fee jobs. Auto-generated lease PDF, expiration alerts, e-signature deferred to V2.
- **Rent & Payments:** Monthly rent-charge generation (`generateRentCharges`) and late-fee generation (`applyLateFees`) both live, idempotent, and node-cron scheduled (daily 02:00/02:10, configurable). Manual payment recording (Landlord/PM, marks COMPLETED immediately) and Stripe Payment Intent creation (Tenant or Landlord/PM) both live and tested. Payment summary aggregation (collected/overdue/expected, role-scoped) live. CSV export live (4.15.1), scoped identically to summary via shared `resolveAccessibleLeaseIds` helper. Refund endpoint live — issues a real Stripe refund for Stripe-paid payments, direct status flip for cash/check. Stripe webhook handler live — verifies signature, reconciles payment status on `payment_intent.succeeded`/`payment_intent.payment_failed`. Still uses `method: "OTHER"` as a placeholder on auto-generated rent/late-fee charges until a real payment method is recorded (`Payment.method` non-nullable — flagged design gap, not yet resolved).
- **Maintenance:** Full ticket lifecycle live and tested — create (tenant on own active lease's unit, or landlord/PM on tenant's behalf), list (role-scoped, filterable by property/unit/status), status update (auto-sets/clears `resolvedAt`), assign (to any user, typically a PM), photos, comments. RLS isolation (SELECT + INSERT) confirmed at 2.13.1. `GET /maintenance-requests/:id` (single-ticket detail) not yet built — flagged gap.
- **Access control:** `requireAuth`, `requireRole`, and `requirePropertyAccess` (landlord-owner-or-active-PM, scoped to `:propertyId`/`:id`) all built and tested. A shared `userHasPropertyAccess`/`userHasLeaseAccess`/`userHasMaintenanceAccess` helper pattern is reused across units/leases/payments/maintenance/messages controllers for non-`:propertyId`-shaped routes — noted as a minor duplication with `requirePropertyAccess`'s inline logic, worth consolidating later.
- **Vendor directory (V2):** lightweight private contact list, not a marketplace — live (4.20.4), landlord-only, 404-not-403 on cross-landlord access attempts.
- **Tenant screening (V2):** self-declared application form — backend live (4.20.3), full lifecycle (generate link → public submit → review → convert to lease); no frontend screens yet.
- **Messaging (V2):** backend live (4.20.5) — per-lease thread, read receipts idempotent; no frontend screens yet.
- **Public listings (V2):** backend live (4.20.2) — publish/unpublish, public detail view, lead capture, lead review; no frontend screens yet.
- **UX:** dark mode infra built (ThemeProvider/useTheme, live). Frontend `AuthContext`/`useAuth`/`ProtectedRoute` live; minimal `Login` page live (role-based redirect working, full design pass deferred to Phase 7 — currently `navigate()` is called in render body, not `useEffect`, a known rough edge). Full route tree now live across public/landlord/tenant (5.1.1–5.1.4) — `LandlordRoutes()`/`TenantRoutes()`/`PublicRoutes()` all invoked as functions returning `<Route>` fragments inside `App.tsx`'s single `<Routes>`, matching the existing `PublicRoutes()` pattern. App shells live: `LandlordLayout` (SideNavBar + TopNavBar, desktop-only so far) and `TenantLayout` (TenantTopNav desktop / TenantBottomTabBar mobile) — both wrap `<Outlet />`. Shared UI primitive library live: `Button`, `Textarea`, `FormField`, `Modal` (wraps existing Base UI `Dialog`), `Toast`/`ToastContext`/`useToast`, `Badge`, `Card`, `Table`/`TableHead`/`TableRow`/`TableCell`/`TableHeaderCell` — all built on real design tokens from `index.css`/`DESIGN_SYSTEM.md`, not invented ones. `QueryClientProvider` wired into `App.tsx` (5.2.1) with a dedicated `queryClient.ts` (staleTime 30s, retry 1, no refetch-on-focus). `ToastProvider` built but not yet globally wired into `App.tsx` (that's 5.8.1). Rest of UX polish (empty states, skeletons, animated modal, page transitions, global toast wiring) is Phase 5.6–5.12/Phase 6 work.
- **Notifications:** schema in place; invite emails currently only logged to console as stubs (`[INVITE STUB]`), not actually sent — real sending is Phase 10 (Resend integration).
- **Collaboration:** PM invite/scoped-access/revoke fully built (invite, accept-invite, and `requirePropertyAccess` enforcement all live and tested).
- **Admin/Reporting:** not yet built (Phase 4+, backend `reportController.ts` live per Section 5, no frontend screen yet).
- **AI:** none, explicitly out of scope.
- **Performance/Technical:** DB indexing confirmed via migration SQL audit. CORS done. Rate limiting live on `/auth` and `/payments` (4.18.1). Vitest added to backend (4.4.1) for unit testing `leaseService.ts`.
- **Security:** Row-Level Security enabled and tested on all 18 tables — landlord isolation (properties, units) and tenant isolation (leases, payments, maintenance_requests) verified via real cross-account API tests. Backend `requireAuth`/`requireRole`/`requirePropertyAccess` middleware verified working as the primary REST API authorization layer (RLS serves as defense-in-depth for any direct Supabase access). Stripe webhook signature verification live, protecting `/webhooks/stripe` from spoofed events.

## 10. DESIGN SYSTEM SUMMARY

**Colors (light mode primary tokens):**

- Primary `#022448` (sidebar, primary buttons, brand) · on-primary `#ffffff`
- Primary container `#1e3a5f` (hover/active states)
- Secondary `#2c6197` (links, secondary CTAs — NOT muted/body text)
- Tertiary/success text `#4db95b` · success badge bg `#8dfa94`
- Error `#ba1a1a` · error container `#ffdad6`
- Background/surface `#f9f9ff` · on-surface `#191c22` · on-surface-variant (muted/body-secondary text — real Tailwind class is `text-surface-on-surface-variant` per `index.css`'s `--color-surface-on-surface-variant` token) `#43474e`
- Surface container lowest (cards/modals) `#ffffff` · outline-variant (borders) `#c4c6cf`

**Custom hex overrides:** brand-navy `#1E3A5F` · brand-navy-light `#EBF1F8` (info banners) · gray-bg-alt `#F7F8FA` · error-red `#D64545` · success-green `#2F9E44` · warning-amber `#E8A33D` · warning-orange `#f97316` (high priority chip) · info-blue-accent `#3B6EA5` (focus rings)

**Dark mode:** activated via `class="dark"` on `<html>`; implemented in Tailwind v4 via `@custom-variant dark (&:where(.dark, .dark *));` in index.css. `ThemeProvider`/`useTheme` built with localStorage persistence, live.

**Typography:** Inter (400/500/600/700/800/900) + Material Symbols Outlined for icons (Stitch export uses Material Symbols; actual app icon set is lucide-react per Section 2 tech stack — Material Symbols names in Stitch HTML are mapped to lucide equivalents by hand when building each screen, e.g. `dashboard`→`LayoutDashboard`, `domain`→`Building2`, `description`→`FileText`, `payments`→`CreditCard`, `build`→`Wrench`, `groups`→`Users`, `badge`→`IdCard`, `assessment`→`BarChart3`). Scale: display-lg 48px/700, headline-lg 32px/700 (H1 desktop, 24px mobile), headline-md 24px/700 (H2), headline-sm 20px/700 (H3/card titles), body-md 16px/400 (default), body-sm 14px/400, label-md 14px/600 (buttons/labels), label-sm 12px/600 (badges/captions).

**Spacing:** 4px base unit. Scale: 4/8/16/24/48/112px. Card padding 24px (16px mobile), section gaps 32–112px, form field gaps 16px.

**Border radius:** 4px chips/tags · 8px buttons/inputs/cards · 12px modals/large cards · 9999px pills/avatars/badges.

**Shadows:** card `0 1px 3px rgba(0,0,0,0.08)` · modal `0 10px 25px rgba(0,0,0,0.15)`.

**Breakpoints:** sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.

**Mobile nav:** off-canvas drawer (landlord/PM, translateX slide, 300ms) with backdrop blur — not yet built (Phase 5.11/5.12 or Phase 13); fixed bottom tab bar (tenant portal, 64px, 5 icons max) — live via `TenantBottomTabBar`.

**Key component styles:** buttons 44–48px height, 8px radius, primary/secondary/ghost/destructive variants, `active:scale-95`–`0.98` press feedback — live via `components/ui/Button.tsx` (wraps existing Base UI `button.tsx` primitive, declares its own `ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>` rather than deriving from the primitive's inferred props, since Base UI's Props type doesn't extract cleanly through `React.ComponentProps`); inputs 44–48px height, 8px radius, focus ring `box-shadow: 0 0 0 2px rgba(59,110,165,0.15–0.2)`; tables collapse to stacked `data-label` cards below 768px (not yet implemented, Table primitive is desktop-only so far); tabs become horizontal scroll-pills on mobile; modals become full-bleed bottom sheets below 640px (not yet implemented — `Modal.tsx` is centered-only so far, built on existing `dialog.tsx` Base UI primitive which already handles focus trap + backdrop-click close).

**Icons:** Material Symbols Outlined in Stitch exports (see Typography note above for the lucide mapping actually used in code), 1.5-equivalent stroke weight, 24px nav, 18–20px inline, 14–16px badges.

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

Last updated: 2026-07-27

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1,
0.10.1, 1.1.1–1.14.1 (all), 2.1.1–2.13.1 (all), 3.1.1, 3.1.2, 3.2.1, 3.3.1, 3.4.1, 3.5.1,
3.6.1, 3.6.2, 3.7.1, 3.7.2, 3.8.1, 3.9.1, 3.10.1, 3.10.2, 3.10.3, 3.11.1, 3.11.2, 3.12.1,
3.13.1, 4.1.1, 4.1.2, 4.1.3, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.4.1, 4.5.1, 4.5.2,
4.6.1, 4.6.2, 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.8.1, 4.9.1, 4.9.2, 4.9.3, 4.10.1, 4.10.2, 4.11.1,
4.11.2, 4.12.1, 4.13.1, 4.14.1, 4.15.1, 4.16.1, 4.16.2, 4.17.1, 4.17.2, 4.18.1, 4.19.1,
4.20.1, 4.20.2, 4.20.3, 4.20.4, 4.20.5, 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.2.1, 5.3.1, 5.3.2,
5.3.3, 5.4.1, 5.4.2, 5.4.3, 5.5.1, 5.5.2, 5.5.3, 5.5.4, 5.5.5, 5.6.1, 5.6.2, 5.7.1, 5.7.2,
5.8.1, 5.9.1, 5.10.1, 5.10.2, 6.1.1, 6.2.1, 6.3.1, 6.4.1, 6.5.1, 7.1.1, 7.1.2, 7.2.1, 7.2.2,
7.3.1, 7.3.2, 7.3.3, 7.4.1, 7.4.2, 7.4.3, 7.5.1, 7.5.2, 7.5.3, 7.6.1, 7.6.2, 7.6.3, 7.7.1,
7.7.2, 7.7.3, 7.8.1, 7.8.2, 7.8.3, 7.9.1, 7.9.2, 7.9.3, 7.10.1, 7.10.2, 7.10.3, 7.11.1,
7.11.2, 7.11.3, 7.12.1, 7.12.2, 7.12.3, 7.13.1, 7.13.2, 7.13.3, 7.13.4, 7.14.1,
7.14.2, 7.14.3, 7.15.1, 7.15.2, 7.15.3, 7.16.1, 7.16.2, 7.16.3, 7.17.1, 7.17.2,
7.17.3, 7.17.4, 7.18.1, 7.18.2, 7.18.3, 7.19.1, 7.19.2, 7.19.3, 7.20.1, 7.20.2,
7.20.3, 7.21.1, 7.21.2, 7.21.3, 7.22.1, 7.22.2, 7.22.3, 7.23.1, 7.23.2, 7.23.3,
7.24.1, 7.24.2, 7.24.3, 7.24.4, 7.25.1, 7.25.2, 7.25.3, 7.26.1, 7.26.2, 7.26.3,
7.27.1, 7.27.2, 7.27.3, 7.28.1, 7.28.2, 7.28.3, 7.29.1, 7.29.2, 7.29.3, 7.30.1,
7.30.2, 7.30.3, 7.31.1, 7.31.2, 7.31.3, 7.32.1, 7.32.2, 7.32.3, 7.33.1, 7.33.2,
7.33.3, 7.34.1, 7.34.2, 7.35.1, 7.35.2, 7.35.3, 7.36.1, 7.36.2, 7.36.3, 7.37.1,
7.37.2, 7.37.3, 7.38.1, 7.38.2, 7.38.3, 7.39.1, 7.39.2, 7.39.3, 7.40.1, 7.40.2,
7.40.3, 7.41.1, 7.41.2, 7.41.3, 7.42.1, 7.42.2, 7.42.3, 7.43.1, 7.43.2, 7.43.3,
7.44.1, 7.44.2, 7.44.3, 7.45.1, 7.45.2, 7.45.3, 7.46.1, 7.46.2, 7.46.3, 7.47.1,
7.47.2, 7.47.3, 7.48.1, 9.1.1, 9.1.2, 9.1.3, 9.1.4, 9.1.5, 9.1.6, 9.2.1, 9.2.2, 9.2.3,
9.2.4, 9.3.1, 9.3.2, 9.3.3, 9.3.4, 9.4.1, 9.5.1, 9.5.2, 9.5.3, 9.6.1, 9.6.2

PHASE 7 COMPLETE. PHASE 8 (AI Feature Integration) SKIPPED per project scope
(no AI features). PHASE 9 (Connect Frontend to Backend) nearly complete —
9.5.1's backend-first unblock (schema + bucket whitelist + PropertyForm
dropzone) has been delivered and is now marked complete pending the test
checklist below; 9.7.1/9.8.1 remain.

Current subtask:
ID: 9.7.1
Title: Wire notification bell polling
Goal: Poll GET /notifications every 30s for unread count badge — Done when:
badge count updates within 30s of a new notification being created
server-side
Files involved: /frontend/src/components/layout/TopNavBar.tsx
Dependency: 7.28.2

Next subtask:
ID: UNKNOWN — _subtasks_checklist.md was not part of this session's uploads
Title: (likely 9.7.2 or 9.8.1, continuing Phase 9's final wiring items —
not fabricated here since guessing a specific "Goal"/"Files involved" from
memory risks steering the next session wrong)
Files involved: TBD
Dependency: TBD
ACTION NEEDED: re-paste `_subtasks_checklist.md` next session so this can
be filled in accurately before continuing past 9.7.1.

9.5.1 completion note: mark 9.5.1 `[x]` on your local `_subtasks_checklist.md`
once the test checklist from the delivery message passes (migration ran,
bucket created and confirmed public, photo upload/edit/remove verified,
PropertiesList card shows real thumbnails, 375px/768px checked). Also see
the storage-bucket outline appended to Section 16 — several other buckets
referenced by earlier phases (`signatures` vs `lease-signatures` naming
mismatch, and a still-missing `listing-photos` bucket) haven't been created
in Supabase yet either, per your note that no buckets exist yet at all.

## 14. ACTIVE CODEBASE

[Everything previously listed remains unchanged and live. New/changed in 7.14.1–7.17.1 batch:]

- `backend/src/controllers/unitController.ts` — added `getUnit` (GET /units/:id
  single-unit lookup with `userHasPropertyAccess` check, 404/403 handling),
  same gap category as the earlier missing `GET /properties/:id`.
- `backend/src/routes/units.ts` — full rewrite, adds `router.get("/:id", requireAuth, getUnit)`.
  No `index.ts` changes needed, `/units` already mounted.
- `frontend/src/lib/api/units.ts` — added `getUnit(id)` typed client.
- `frontend/src/lib/api/leases.ts` — new file. `Lease`/`LeaseStatus`/`LateFeeType`
  types, `listLeases`, `getLease`, `createLease`, `terminateLease`, `renewLease`,
  `getLeaseDocument` typed clients.
- `frontend/src/lib/api/tenants.ts` — new file. `Tenant` type (joins tenant
  name/email/phone onto lease + unit + property), `listTenants({propertyId?, search?})`
  against the existing `GET /tenants` endpoint.
- `frontend/src/pages/UnitDetail.tsx` — new file (7.14.1–7.14.3, desktop + responsive
  in one pass). Breadcrumb, header with status badge, 55/45 grid (Current Lease card
  with vacant-state CTA + Unit Specs card on left, Quick Info card on right), Lease
  History/Maintenance History tabs reusing `PropertyDetail.tsx`'s table-to-cards
  pattern. Maintenance History tab is a placeholder pending Phase 7's Maintenance
  Queue screens. Wired to real `getUnit`, `listProperties`, `listLeases`, `listTenants`.
- `frontend/src/pages/LeasesList.tsx` — new file (7.15.1–7.15.3). Status filter
  pills (All/Active/Expired/Terminated), property dropdown, tenant-name search,
  desktop table / mobile stacked cards, row click navigates to `/leases/:id`.
  Wired to real `listLeases`, `listProperties`, `listTenants`.
- `frontend/src/pages/CreateLease.tsx` — new file (7.16.1–7.16.3). Unit selector
  (with unit-spec preview), tenant name/email, lease term fields, toggleable late-fee
  section (flat/percent), mobile sticky bottom submit bar. Supports `?unitId=`
  pre-fill from Unit Detail's "Create Lease" CTA. Wired to real `createLease`,
  redirects to `/leases/:id` on success and shows a tenant-invite-sent toast.
- `frontend/src/pages/LeaseDetail.tsx` — new file (7.17.1 only — desktop layout with
  **mock data**, matching design). Header with avatar/status/lease-progress bar,
  45/55 grid (Lease Terms + Document card on left, Payment Ledger table +
  Record Payment button on right). Wiring to `GET /leases/:id`, the real payment
  ledger, and the Terminate/Renew "..." menu is explicitly deferred to 7.17.2–7.17.3.
- `frontend/src/routes/landlordRoutes.tsx` — full rewrite. `/units/:id`, `/leases`,
  `/leases/new`, `/leases/:id` now render `UnitDetail`, `LeasesList`, `CreateLease`,
  `LeaseDetail` respectively instead of `Placeholder`.

- `frontend/src/lib/api/dashboard.ts` — new file. `getLandlordDashboard()` typed
  client for `GET /dashboard/landlord`.
- `frontend/src/lib/api/payments.ts` — new file. `getPaymentsSummary({propertyId?, unitId?})`
  typed client for `GET /payments/summary`.
- `frontend/src/pages/LandlordDashboard.tsx` — rewritten from placeholder.
  4 stat cards (occupancy, income collected vs expected, open tickets, total
  units), expiring-leases panel (30-day window), loading skeletons, empty
  state for zero-property landlords linking to `/onboarding`.
- `frontend/src/pages/PropertiesList.tsx` — rewritten from placeholder.
  Search + sort (name/city), card grid wired to real `listProperties()`,
  empty state, mobile FAB replacing the header "Add Property" button below `md`.
- `frontend/src/pages/PropertyForm.tsx` — new file, handles both create
  (`/properties/new`) and edit (`/properties/:id/edit`) off one component.
  Basic Info + Address sections, Danger Zone with delete gated behind a
  `Modal` confirmation, sticky save button on desktop / fixed bottom bar on
  mobile. No `GET /properties/:id` endpoint exists, so edit mode loads via
  `listProperties()` and finds the match client-side — flagged below.
- `frontend/src/pages/PropertyDetail.tsx` — rewritten from placeholder.
  Header banner, stat strip (horizontal-scroll below `md`), Units tab (table
  on desktop, stacked cards on mobile) wired to real `listUnits()`,
  Financials tab wired to real `getPaymentsSummary()` for top-line numbers
  with a CSV-export link in place of a row-level ledger table — see Known
  Issues, no such endpoint exists yet. "Open Tickets" stat is hardcoded to 0
  pending a property-scoped maintenance-count endpoint (also flagged below).
- `frontend/src/routes/landlordRoutes.tsx` — `/dashboard`, `/properties`,
  `/properties/new`, `/properties/:id`, `/properties/:id/edit` now render
  real components instead of `Placeholder`.

[New/changed in the visual design pass (Login, Signup, ForgotPassword,
ResetPassword, VerifyEmail, AcceptInvite, Landing — requested separately from
subtask work, not tied to a checklist item):]

- `frontend/src/index.css` — added `--color-brass: #b8935b` and
  `--color-brass-light: #f4ead9` (additive only, no existing tokens changed)
  plus a `draw-key` keyframe, for a signature "ward-cut key" line motif used
  across the auth flow and landing page.
- `frontend/src/pages/Login.tsx`, `Signup.tsx`, `ForgotPassword.tsx`,
  `ResetPassword.tsx`, `VerifyEmail.tsx`, `AcceptInvite.tsx` — visual rewrite
  only (logic unchanged): dark brand panel with the key-line motif and an
  eyebrow label instead of icon-in-a-box, tighter uppercase label/input
  rhythm, brass focus rings/accents.
- `frontend/src/pages/Landing.tsx` — full visual rewrite: dark hero with the
  key motif as background texture instead of gradient blobs, an asymmetric
  feature grid (one dark stat-anchor tile + 4 light tiles) replacing the
  identical 4-card grid, and a literal "keyring" motif for the how-it-works
  section (three numbered key-tags on a ring) in place of generic numbered
  circles. Feedback from the person after this pass was that it didn't land
  well — flagged in Known Issues; the auth-flow screens using the same
  language have not received the same negative feedback.

[Everything previously listed remains unchanged and live. New/changed in 7.9.1–7.9.3 batch:]

- `frontend/src/lib/api/properties.ts` — new file. Typed client for
  `GET/POST /properties`, `PATCH/DELETE /properties/:id`,
  `POST /properties/:id/archive`, `POST /properties/:id/invite-manager`.
- `frontend/src/lib/api/units.ts` — new file. Typed client for
  `GET/POST /units`, `PATCH/DELETE /units/:id`.
- `frontend/src/components/onboarding/StepProperty.tsx` — new file. Step 1
  form (name, address, city/state/zip) with `isStepPropertyValid` validity
  helper exported for the wizard shell.
- `frontend/src/components/onboarding/StepUnit.tsx` — new file. Step 2 form
  (unit number, bedrooms, bathrooms, sqft, base rent) with
  `isStepUnitValid` helper.
- `frontend/src/components/onboarding/StepInvite.tsx` — new file. Step 3
  form (tenant name/email) — see Known Issues below re: no standalone
  invite-tenant endpoint.
- `frontend/src/pages/Onboarding.tsx` — rewritten from placeholder. Full
  3-step wizard: Step 1 calls `createProperty`, Step 2 calls `createUnit`
  against the new property, Step 3 either hands off to
  `/leases/new?unitId=...&tenantEmail=...&tenantFullName=...` (real invite
  fires there) or finishes straight to `/dashboard`. "Skip for now" available
  on every step. Step indicator collapses to "Step X of 3" text below `sm`.
- `frontend/src/routes/landlordRoutes.tsx` — added `/onboarding` route
  rendering `Onboarding` directly inside `ProtectedRoute` (sibling to the
  `LandlordLayout`-wrapped routes, not inside it, since onboarding has no
  sidebar chrome).

[Everything previously listed remains unchanged and live. New/changed in 7.7.2–7.8.3 batch:]

- `backend/src/controllers/authController.ts` — added `resendVerification` export
  (calls `supabaseAdmin.auth.resend({ type: "signup", email })`, returns
  `{ message, alreadyVerified? }`, 429 on rate limit).
- `backend/src/routes/auth.ts` — added
  `router.post("/verify-email/resend", requireAuth, resendVerification)`.
- `frontend/src/lib/api/auth.ts` — added `resendVerification()`,
  `checkVerificationStatus()`, and `acceptInvite()` client functions.
- `frontend/src/pages/VerifyEmail.tsx` — rewritten: resend button now calls the
  real endpoint (loading + rate-limit toast handling), a 5s poll against
  `/auth/verify-email/status` auto-redirects to `/dashboard` on verification,
  responsive padding/type sizing added for 768px/375px.
- `frontend/src/pages/AcceptInvite.tsx` — new file. Split-screen (brand panel +
  form) matching the Stitch design, reads invited email from `?email=` query
  param (read-only field), password + confirm-password fields with
  show/hide toggle, calls `acceptInvite()` then `supabase.auth.setSession(...)`
  to sync the returned tokens into the frontend Supabase client so
  `AuthContext` picks up the session, redirects to `/dashboard` on success.
  Renders a dedicated "invite no longer valid" state on a 404 from the
  backend. Left brand panel hides below `lg` (1024px) per the design's own
  breakpoint; all touch targets ≥44px.
- `frontend/src/routes/publicRoutes.tsx` — `/accept-invite` now renders the
  real `AcceptInvite` component instead of the `Placeholder`.

[Everything previously listed remains unchanged and live. New/changed this batch (5.6.1–6.2.1):]

/frontend/src/components/ui/ThemeToggle.tsx — new (5.6.1). Sun/moon toggle
button using the real `useTheme()` API (`theme`, `toggleTheme`).

```tsx
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors",
        className,
      )}
    >
      <Sun
        size={20}
        className={cn(
          "absolute transition-all duration-200",
          isDark
            ? "opacity-0 -rotate-90 scale-50"
            : "opacity-100 rotate-0 scale-100",
        )}
      />
      <Moon
        size={20}
        className={cn(
          "absolute transition-all duration-200",
          isDark
            ? "opacity-100 rotate-0 scale-100"
            : "opacity-0 rotate-90 scale-50",
        )}
      />
    </button>
  );
}
```

/frontend/src/components/layout/TopNavBar.tsx — modified (5.6.2). Added
`<ThemeToggle />` next to notifications/profile menu; all prior logic
(search box, notifications, dropdown, logout) unchanged.

```tsx
import { useState } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function TopNavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleLogout() {
    setMenuOpen(false);
    await logout();
    navigate("/login");
  }

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <div className="hidden md:flex items-center gap-2 text-surface-on-surface-variant bg-surface-container rounded-lg px-3 py-2 w-72">
        <Search size={16} />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-body-sm w-full placeholder:text-surface-on-surface-variant"
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        <ThemeToggle />

        <button
          aria-label="Notifications"
          className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container"
        >
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 min-h-[44px]"
          >
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
              {initials || "?"}
            </div>
            <ChevronDown
              size={16}
              className="hidden md:block text-surface-on-surface-variant"
            />
          </button>

          {menuOpen && (
            <div
              className={cn(
                "absolute right-0 mt-2 w-44 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-md py-1 z-30",
              )}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/settings/profile");
                }}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container text-error"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
```

/frontend/src/components/layout/TenantTopNav.tsx — modified (5.6.2). Added
`<ThemeToggle />` before the avatar; nav links unchanged.

```tsx
import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const LINKS = [
  { to: "/portal", label: "Home", end: true },
  { to: "/portal/lease", label: "Lease" },
  { to: "/portal/payments", label: "Payments" },
  { to: "/portal/maintenance", label: "Maintenance" },
];

export default function TenantTopNav() {
  const { user } = useAuth();
  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="hidden md:flex items-center h-16 px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <span className="font-extrabold text-headline-sm text-primary">
        Keystead
      </span>

      <nav className="flex items-center gap-6 ml-10">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "text-label-md font-semibold",
                isActive
                  ? "text-primary"
                  : "text-surface-on-surface-variant hover:text-primary",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
          {initials || "?"}
        </div>
      </div>
    </header>
  );
}
```

/frontend/src/pages/NotFound.tsx — new (5.7.1). Matches Stitch
`keystead_404_not_found` export. CTA routes to `/portal` (tenant),
`/dashboard` (landlord/PM), or `/` (logged out).

```tsx
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function NotFound() {
  const { user } = useAuth();
  const ctaTarget =
    user?.role === "tenant" ? "/portal" : user ? "/dashboard" : "/";
  const ctaLabel = user ? "Go to Dashboard" : "Go Home";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div className="w-full max-w-[480px] flex flex-col items-center text-center">
        <div className="h-40 w-full flex items-center justify-center mb-12 animate-[float_6s_ease-in-out_infinite]">
          <svg
            className="w-auto h-full"
            fill="none"
            height="160"
            viewBox="0 0 200 160"
            width="200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M40 80L100 30L160 80V140H40V80Z"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
            <path
              d="M100 30V10"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <path
              d="M100 140H130M70 140H40"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <circle cx="100" cy="85" fill="white" r="32" />
            <path
              d="M92 78C92 73.5817 95.5817 70 100 70C104.418 70 108 73.5817 108 78C108 81 106 83 103 85C101.5 86 100 88 100 90"
              stroke="#022448"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
            <circle cx="100" cy="98" fill="#022448" r="2.5" />
            <path
              d="M150 40L170 60"
              stroke="#022448"
              strokeDasharray="4 6"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M30 110L50 130"
              stroke="#022448"
              strokeDasharray="4 6"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
        </div>

        <h1 className="text-[64px] leading-none tracking-[0.05em] font-bold text-primary mb-4">
          404
        </h1>
        <h2 className="text-[22px] font-bold text-on-surface mb-2">
          Page not found
        </h2>
        <p className="text-[15px] text-surface-on-surface-variant max-w-[360px] leading-relaxed mb-12">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to={ctaTarget}
          className="group relative flex items-center justify-center w-full max-w-[240px] h-12 bg-primary text-on-primary rounded-lg text-label-md font-semibold transition-all duration-200 hover:bg-primary-container active:scale-[0.98] shadow-sm"
        >
          <span>{ctaLabel}</span>
          <span
            className="ml-2 transition-transform group-hover:translate-x-1"
            aria-hidden
          >
            →
          </span>
        </Link>
      </div>

      <div className="absolute bottom-6 w-full text-center">
        <span className="text-headline-sm font-bold text-primary opacity-20 select-none">
          Keystead
        </span>
      </div>
    </main>
  );
}
```

/frontend/src/index.css — modified (5.7.1). Added the `float` keyframe used
by NotFound's illustration animation (appended after the `@theme` block,
rest of file unchanged from Section 14's existing full listing):

```css
@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}
```

/frontend/src/pages/ServerError.tsx — new (5.7.2). Matches Stitch
`keystead_500_server_error_2` export. "Try Again" reloads the page.
Illustration uses an inline emoji placeholder rather than the Stitch export's
hosted image URL (not a real project asset) — flagged in Known Issues.

```tsx
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function ServerError() {
  const { user } = useAuth();
  const dashboardTarget =
    user?.role === "tenant" ? "/portal" : user ? "/dashboard" : "/";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <main className="w-full max-w-[480px] flex flex-col items-center text-center gap-6">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="absolute inset-0 opacity-10 bg-primary rounded-full scale-110" />
          <div className="relative w-24 h-24 rounded-2xl bg-surface-container flex items-center justify-center">
            <span className="text-4xl" aria-hidden>
              ⚙️
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-bold leading-tight text-on-surface">
          Something went wrong
        </h1>
        <p className="text-[15px] text-surface-on-surface-variant leading-relaxed max-w-[360px] mx-auto">
          We're having trouble loading this page. Please try again in a moment.
        </p>

        <div className="flex flex-row items-center justify-center gap-4 w-full pt-2">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-6 h-12 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
          >
            <RefreshCw size={18} />
            <span>Try Again</span>
          </button>

          <Link
            to={dashboardTarget}
            className="flex items-center justify-center bg-surface-container-lowest text-primary border border-primary font-semibold px-6 h-12 rounded-lg hover:bg-surface-container-low active:scale-[0.98] transition-all"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>

      <footer className="mt-12 py-6 text-center w-full">
        <p className="text-surface-on-surface-variant text-label-sm">
          © 2026 Keystead Property Management. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
```

/frontend/src/App.tsx — modified (5.8.1). Added `ToastProvider` wrapping
`<Routes>` inside `ThemeProvider`.

```tsx
import { Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { PublicRoutes } from "@/routes/publicRoutes";
import { LandlordRoutes } from "@/routes/landlordRoutes";
import { TenantRoutes } from "@/routes/tenantRoutes";
import { queryClient } from "@/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <Routes>
            {PublicRoutes()}
            {LandlordRoutes()}
            {TenantRoutes()}
          </Routes>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
```

/frontend/src/components/ui/Skeleton.tsx — new (5.9.1). `Skeleton`,
`SkeletonCard`, `SkeletonRow` pulsing placeholders.

```tsx
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse bg-surface-container rounded-md", className)}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-4 md:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-3">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
}

export function SkeletonRow({ columns = 4 }: { columns?: number }) {
  return (
    <tr className="border-b border-outline-variant last:border-0">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full max-w-[140px]" />
        </td>
      ))}
    </tr>
  );
}
```

/frontend/src/lib/queryClient.ts — verified, unchanged (5.10.1). Already
existed with correct config, no edit needed:

```ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

/frontend/src/lib/apiClient.ts — new (5.10.2). Native `fetch` wrapper
(no axios in package.json) injecting the Supabase access token per request.

```ts
import { supabase } from "@/lib/supabase";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export class ApiError extends Error {
  status: number;
  body: unknown;
  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

async function getAuthHeader(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const authHeader = await getAuthHeader();

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeader,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => undefined);
    throw new ApiError(
      res.status,
      (body as { error?: string })?.error ?? `Request failed (${res.status})`,
      body,
    );
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path, { method: "GET" }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
    }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
```

/frontend/src/lib/motionVariants.ts — new (6.1.1). Shared fade/slide-up/
scale-in Framer Motion variants at 150–200ms ease-out.

```ts
import type { Variants } from "framer-motion";

export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.18, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: "easeOut" } },
};

export const slideUpVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

export const scaleInVariants: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.18, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};
```

/frontend/src/components/ui/AnimatedModal.tsx — new (6.2.1). Wraps the
existing `Modal`/`dialog.tsx` primitive with Framer Motion enter/exit using
`scaleInVariants`, falling back to `fadeVariants` under
`prefers-reduced-motion`.

```tsx
import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { scaleInVariants, fadeVariants } from "@/lib/motionVariants";

export function AnimatedModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? fadeVariants : scaleInVariants;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogContent asChild>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={variants}
            >
              <DialogHeader>
                <DialogTitle className="text-headline-sm">{title}</DialogTitle>
                {description && (
                  <DialogDescription>{description}</DialogDescription>
                )}
              </DialogHeader>
              <div className="py-2">{children}</div>
              {footer && <DialogFooter>{footer}</DialogFooter>}
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
```

/frontend/src/routes/landlordRoutes.tsx — new (5.1.2). Exports LandlordRoutes(),
called as {LandlordRoutes()} inside App.tsx's <Routes>, matching PublicRoutes()'s
existing invocation pattern. One parent <Route element={<ProtectedRoute
allowedRoles={["landlord","property_manager"]}><LandlordLayout/></ProtectedRoute>}>
wrapping 18 nested placeholder child routes (dashboard, properties [+new/:id/:id/edit],
units/:id, leases [+new/:id], payments, maintenance [+:id], tenants [+:id], team,
reports, settings/profile|notifications|billing).

```tsx
import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import LandlordLayout from "@/layouts/LandlordLayout";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="p-6">
      <h1 className="text-headline-md font-bold text-on-surface">{label}</h1>
      <p className="text-surface-on-surface-variant mt-2">
        Placeholder — built out in Phase 7.
      </p>
    </div>
  );
}

export function LandlordRoutes() {
  return (
    <>
      <Route
        element={
          <ProtectedRoute allowedRoles={["landlord", "property_manager"]}>
            <LandlordLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Placeholder label="Dashboard" />} />
        <Route
          path="/properties"
          element={<Placeholder label="Properties" />}
        />
        <Route
          path="/properties/new"
          element={<Placeholder label="Add Property" />}
        />
        <Route
          path="/properties/:id"
          element={<Placeholder label="Property Detail" />}
        />
        <Route
          path="/properties/:id/edit"
          element={<Placeholder label="Edit Property" />}
        />
        <Route
          path="/units/:id"
          element={<Placeholder label="Unit Detail" />}
        />
        <Route path="/leases" element={<Placeholder label="Leases" />} />
        <Route
          path="/leases/new"
          element={<Placeholder label="Create Lease" />}
        />
        <Route
          path="/leases/:id"
          element={<Placeholder label="Lease Detail" />}
        />
        <Route path="/payments" element={<Placeholder label="Payments" />} />
        <Route
          path="/maintenance"
          element={<Placeholder label="Maintenance Queue" />}
        />
        <Route
          path="/maintenance/:id"
          element={<Placeholder label="Maintenance Detail" />}
        />
        <Route path="/tenants" element={<Placeholder label="Tenants" />} />
        <Route
          path="/tenants/:id"
          element={<Placeholder label="Tenant Detail" />}
        />
        <Route path="/team" element={<Placeholder label="Team" />} />
        <Route path="/reports" element={<Placeholder label="Reports" />} />
        <Route
          path="/settings/profile"
          element={<Placeholder label="Settings — Profile" />}
        />
        <Route
          path="/settings/notifications"
          element={<Placeholder label="Settings — Notifications" />}
        />
        <Route
          path="/settings/billing"
          element={<Placeholder label="Settings — Billing" />}
        />
      </Route>
    </>
  );
}
```

/frontend/src/routes/tenantRoutes.tsx — new (5.1.3). Same pattern, TenantRoutes(),
ProtectedRoute allowedRoles={["tenant"]} wrapping TenantLayout, 8 nested placeholder
routes under /portal.

```tsx
import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import TenantLayout from "@/layouts/TenantLayout";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="p-4">
      <h1 className="text-headline-sm font-bold text-on-surface">{label}</h1>
      <p className="text-surface-on-surface-variant mt-2">
        Placeholder — built out in Phase 7.
      </p>
    </div>
  );
}

export function TenantRoutes() {
  return (
    <>
      <Route
        element={
          <ProtectedRoute allowedRoles={["tenant"]}>
            <TenantLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/portal" element={<Placeholder label="Home" />} />
        <Route path="/portal/lease" element={<Placeholder label="Lease" />} />
        <Route
          path="/portal/payments"
          element={<Placeholder label="Payments" />}
        />
        <Route
          path="/portal/payments/pay"
          element={<Placeholder label="Pay Rent" />}
        />
        <Route
          path="/portal/maintenance"
          element={<Placeholder label="Maintenance" />}
        />
        <Route
          path="/portal/maintenance/new"
          element={<Placeholder label="New Request" />}
        />
        <Route
          path="/portal/maintenance/:id"
          element={<Placeholder label="Request Detail" />}
        />
        <Route
          path="/portal/settings"
          element={<Placeholder label="Settings" />}
        />
      </Route>
    </>
  );
}
```

/frontend/src/routes/publicRoutes.tsx — extended (5.1.4). Same PublicRoutes()
function from 5.1.1, now with /listings/:id, /apply/:token, and a catch-all \*
appended (all still Placeholder). Full current content:

```tsx
import { Route } from "react-router-dom";
import Login from "@/pages/Login";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
      <p>{label}</p>
    </div>
  );
}

export function PublicRoutes() {
  return (
    <>
      <Route path="/" element={<Placeholder label="Keystead — Landing" />} />
      <Route path="/signup" element={<Placeholder label="Sign Up" />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/forgot-password"
        element={<Placeholder label="Forgot Password" />}
      />
      <Route
        path="/reset-password"
        element={<Placeholder label="Reset Password" />}
      />
      <Route
        path="/verify-email"
        element={<Placeholder label="Verify Email" />}
      />
      <Route
        path="/accept-invite"
        element={<Placeholder label="Accept Invite" />}
      />
      <Route path="/listings/:id" element={<Placeholder label="Listing" />} />
      <Route path="/apply/:token" element={<Placeholder label="Apply" />} />
      <Route path="*" element={<Placeholder label="404 — Not Found" />} />
    </>
  );
}
```

/frontend/src/lib/queryClient.ts — new (5.2.1).

```ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

/frontend/src/App.tsx — updated (5.2.1). QueryClientProvider added around the
existing ThemeProvider/Routes; PublicRoutes()/LandlordRoutes()/TenantRoutes() all
now invoked inside the one <Routes>. main.tsx unchanged (BrowserRouter→AuthProvider
still live there from before this session).

```tsx
import { Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { PublicRoutes } from "@/routes/publicRoutes";
import { LandlordRoutes } from "@/routes/landlordRoutes";
import { TenantRoutes } from "@/routes/tenantRoutes";
import { queryClient } from "@/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Routes>
          {PublicRoutes()}
          {LandlordRoutes()}
          {TenantRoutes()}
        </Routes>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
```

/frontend/src/components/layout/SideNavBar.tsx — new (5.3.1). 8 nav items
(Dashboard/Properties/Leases/Payments/Maintenance[+pulse badge]/Tenants/Team/Reports)
matching the real Stitch `keystead_landlord_dashboard_2` sidebar export, lucide
icons mapped from its Material Symbols names, active state = bg-primary-container +
left border accent.

```tsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  FileText,
  CreditCard,
  Wrench,
  Users,
  IdCard,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/properties", label: "Properties", icon: Building2 },
  { to: "/leases", label: "Leases", icon: FileText },
  { to: "/payments", label: "Payments", icon: CreditCard },
  { to: "/maintenance", label: "Maintenance", icon: Wrench, badge: true },
  { to: "/tenants", label: "Tenants", icon: Users },
  { to: "/team", label: "Team", icon: IdCard },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

export default function SideNavBar() {
  return (
    <aside className="hidden md:flex flex-col h-screen w-64 sticky top-0 bg-primary py-6 shrink-0">
      <div className="px-6 mb-8 flex items-center gap-2">
        <Building2 className="text-on-primary" size={28} />
        <h1 className="text-headline-sm font-extrabold text-on-primary tracking-tight">
          Keystead
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all duration-200",
                isActive
                  ? "bg-primary-container text-on-primary border-l-4 border-primary-fixed"
                  : "text-on-primary-container hover:bg-primary-container/50 hover:text-on-primary",
              )
            }
          >
            <span className="flex items-center gap-3">
              <Icon size={20} className="shrink-0" />
              {label}
            </span>
            {badge && (
              <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
```

/frontend/src/components/layout/TopNavBar.tsx — new (5.3.2). Search box (desktop
only), notification bell (static badge), avatar dropdown with initials from
useAuth().user.fullName, Settings/Logout.

```tsx
import { useState } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function TopNavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleLogout() {
    setMenuOpen(false);
    await logout();
    navigate("/login");
  }

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <div className="hidden md:flex items-center gap-2 text-surface-on-surface-variant bg-surface-container rounded-lg px-3 py-2 w-72">
        <Search size={16} />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-body-sm w-full placeholder:text-surface-on-surface-variant"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button
          aria-label="Notifications"
          className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container"
        >
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 min-h-[44px]"
          >
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
              {initials || "?"}
            </div>
            <ChevronDown
              size={16}
              className="hidden md:block text-surface-on-surface-variant"
            />
          </button>

          {menuOpen && (
            <div
              className={cn(
                "absolute right-0 mt-2 w-44 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-md py-1 z-30",
              )}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/settings/profile");
                }}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container text-error"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
```

/frontend/src/layouts/LandlordLayout.tsx — new (5.3.3).

```tsx
import { Outlet } from "react-router-dom";
import SideNavBar from "@/components/layout/SideNavBar";
import TopNavBar from "@/components/layout/TopNavBar";

export default function LandlordLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <SideNavBar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavBar />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

/frontend/src/components/layout/TenantBottomTabBar.tsx — new (5.4.1). 5 tabs
(Home/Lease/Payments/Repairs/More), 44×44px min touch targets, safe-area padding.

```tsx
import { NavLink } from "react-router-dom";
import {
  Home,
  FileText,
  CreditCard,
  Wrench,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/portal", label: "Home", icon: Home, end: true },
  { to: "/portal/lease", label: "Lease", icon: FileText },
  { to: "/portal/payments", label: "Payments", icon: CreditCard },
  { to: "/portal/maintenance", label: "Repairs", icon: Wrench },
  { to: "/portal/settings", label: "More", icon: MoreHorizontal },
];

export default function TenantBottomTabBar() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest border-t border-outline-variant flex items-stretch z-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] text-label-sm",
              isActive ? "text-primary" : "text-surface-on-surface-variant",
            )
          }
        >
          <Icon size={22} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
```

/frontend/src/components/layout/TenantTopNav.tsx — new (5.4.2). Desktop-only
simplified top nav, same fullName-initials pattern as TopNavBar.

```tsx
import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/portal", label: "Home", end: true },
  { to: "/portal/lease", label: "Lease" },
  { to: "/portal/payments", label: "Payments" },
  { to: "/portal/maintenance", label: "Maintenance" },
];

export default function TenantTopNav() {
  const { user } = useAuth();
  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="hidden md:flex items-center h-16 px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <span className="font-extrabold text-headline-sm text-primary">
        Keystead
      </span>

      <nav className="flex items-center gap-6 ml-10">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "text-label-md font-semibold",
                isActive
                  ? "text-primary"
                  : "text-surface-on-surface-variant hover:text-primary",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
        {initials || "?"}
      </div>
    </header>
  );
}
```

/frontend/src/layouts/TenantLayout.tsx — new (5.4.3).

```tsx
import { Outlet } from "react-router-dom";
import TenantTopNav from "@/components/layout/TenantTopNav";
import TenantBottomTabBar from "@/components/layout/TenantBottomTabBar";

export default function TenantLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <TenantTopNav />
      <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
        <Outlet />
      </main>
      <TenantBottomTabBar />
    </div>
  );
}
```

/frontend/src/components/ui/Button.tsx — new (5.5.1). Wraps the existing
Base UI `button.tsx` primitive. Declares its own ButtonProps against
ButtonHTMLAttributes rather than deriving from the primitive's inferred props
(Base UI's Props type doesn't extract cleanly through React.ComponentProps —
caused two rounds of TS errors this session, see Known Issues) — final working
version:

```tsx
import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export type KeysteadVariant = "primary" | "secondary" | "ghost" | "destructive";

const variantClassMap: Record<KeysteadVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-container",
  secondary:
    "bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-container",
  ghost: "bg-transparent text-on-surface hover:bg-surface-container",
  destructive: "bg-error text-on-error hover:bg-error/90",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KeysteadVariant;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      className={cn(
        "text-label-md font-semibold rounded-lg active:scale-95 transition-transform",
        variantClassMap[variant],
        className,
      )}
      {...props}
    />
  );
}
```

/frontend/src/components/ui/Textarea.tsx — new (5.5.2).

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  error?: boolean;
}

export function Textarea({ className, error, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-h-24 rounded-md border border-input bg-transparent px-2.5 py-2 text-body-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-surface-on-surface-variant focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        error &&
          "border-error focus-visible:ring-error/20 focus-visible:border-error",
        className,
      )}
      {...props}
    />
  );
}
```

/frontend/src/components/ui/FormField.tsx — new (5.5.2).

```tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FormField({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="text-label-md font-semibold text-on-surface"
      >
        {label}
      </label>
      {children}
      {error && <p className="text-body-sm text-error">{error}</p>}
    </div>
  );
}
```

/frontend/src/components/ui/Modal.tsx — new (5.5.3). Built on the existing
`dialog.tsx` Base UI primitive (focus trap + backdrop-click close already
handled there).

```tsx
import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-headline-sm">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="py-2">{children}</div>
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
```

/frontend/src/contexts/toast-context.ts — new (5.5.4). Split from
ToastContext.tsx per the same React-Context/Fast-Refresh pattern already used
for auth-context.ts/theme-context.ts.

```ts
import { createContext } from "react";

export type ToastVariant = "success" | "error" | "info";
export interface ToastContextValue {
  success: (msg: string) => void;
  error: (msg: string) => void;
  info: (msg: string) => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(
  undefined,
);
```

/frontend/src/components/ui/Toast.tsx — new (5.5.4).

```tsx
import type { ReactNode } from "react";
import { CheckCircle2, XCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToastVariant } from "@/contexts/toast-context";

const styles: Record<ToastVariant, { bg: string; icon: ReactNode }> = {
  success: {
    bg: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    icon: <CheckCircle2 size={18} />,
  },
  error: {
    bg: "bg-error-container text-on-error-container",
    icon: <XCircle size={18} />,
  },
  info: {
    bg: "bg-secondary-fixed text-on-secondary-fixed-variant",
    icon: <Info size={18} />,
  },
};

export function Toast({
  variant,
  children,
}: {
  variant: ToastVariant;
  children: ReactNode;
}) {
  const s = styles[variant];
  return (
    <div
      className={cn(
        "flex items-center gap-2 px-4 py-3 rounded-lg shadow-md text-label-md font-semibold min-w-64",
        s.bg,
      )}
    >
      {s.icon}
      {children}
    </div>
  );
}
```

/frontend/src/contexts/ToastContext.tsx — new (5.5.4). Not yet wired into
App.tsx globally — that's 5.8.1; test by wrapping a scratch page directly for now.

```tsx
import { useCallback, useState, type ReactNode } from "react";
import { ToastContext, type ToastVariant } from "./toast-context";
import { Toast } from "@/components/ui/Toast";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = useCallback((message: string, variant: ToastVariant) => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const value: import("./toast-context").ToastContextValue = {
    success: (msg: string) => push(msg, "success"),
    error: (msg: string) => push(msg, "error"),
    info: (msg: string) => push(msg, "info"),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <Toast key={t.id} variant={t.variant}>
            {t.message}
          </Toast>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
```

/frontend/src/hooks/useToast.ts — new (5.5.4).

```ts
import { useContext } from "react";
import { ToastContext } from "@/contexts/toast-context";

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
```

/frontend/src/components/ui/Badge.tsx — new (5.5.5).

```tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "error" | "neutral";

const variantClassMap: Record<BadgeVariant, string> = {
  success: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
  warning: "bg-[#fdecd2] text-[#7a4d0f]",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-surface-container text-surface-on-surface-variant",
};

export function Badge({
  variant = "neutral",
  children,
}: {
  variant?: BadgeVariant;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-label-sm font-semibold uppercase tracking-wide",
        variantClassMap[variant],
      )}
    >
      {children}
    </span>
  );
}
```

/frontend/src/components/ui/Card.tsx — new (5.5.5).

```tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "bg-surface-container-lowest rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-4 md:p-6 transition-shadow hover:shadow-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
```

/frontend/src/components/ui/Table.tsx — new (5.5.5). Desktop-only so far — the
stacked-card mobile behavior in Section 10 is not yet implemented on this
primitive.

```tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-outline-variant bg-surface-container-lowest">
      <table className="w-full text-body-sm">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-surface-container-low">{children}</thead>;
}

export function TableRow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <tr
      className={cn("border-b border-outline-variant last:border-0", className)}
    >
      {children}
    </tr>
  );
}

export function TableCell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <td className={cn("px-4 py-3 text-on-surface", className)}>{children}</td>
  );
}

export function TableHeaderCell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <th
      className={cn(
        "px-4 py-3 text-left text-label-sm font-semibold text-surface-on-surface-variant uppercase",
        className,
      )}
    >
      {children}
    </th>
  );
}
```

Verification status: 5.1.2–5.5.5 have been through two rounds of live TS-error
fixes this session (Button.tsx specifically — see Known Issues) but have not
yet had a full browser check of every route/component by the user. Run the
test checklist for each subtask before the next `git push`.

### 7.4.1–7.7.1 batch — authoritative current file contents

The Section 14 snapshots above for `publicRoutes.tsx`, `Login.tsx`, and
`Signup.tsx` are stale (pre-7.x). These entries below are the current,
correct, tested content — treat these as overriding anything with the same
filename listed earlier in Section 14. Also includes fixes for the two build
errors hit this session (Signup.tsx's Zod v4 `.literal()` overload mismatch,
ResetPassword.tsx's `useMemo` inline-function ESLint rule).

`/frontend/src/lib/api/auth.ts` (adds forgotPassword/resetPassword to the
existing signup export):

```tsx
import { apiClient, ApiError } from "@/lib/apiClient";

export interface SignupPayload {
  email: string;
  password: string;
  fullName: string;
}

export interface SignupResponse {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export function signup(payload: SignupPayload) {
  return apiClient.post<SignupResponse>("/auth/signup", payload);
}

export interface ForgotPasswordPayload {
  email: string;
}

export function forgotPassword(payload: ForgotPasswordPayload) {
  return apiClient.post<{ message: string }>("/auth/forgot-password", payload);
}

export interface ResetPasswordPayload {
  accessToken: string;
  newPassword: string;
}

export function resetPassword(payload: ResetPasswordPayload) {
  return apiClient.post<{ message: string }>("/auth/reset-password", payload);
}

export { ApiError };
```

`/frontend/src/pages/Signup.tsx` (FIXED — `z.literal(true, { errorMap })` is
Zod v3 syntax; this project's installed Zod is v4, whose `.literal()` overload
only accepts `{ error, message }`, not `errorMap`):

```tsx
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { z } from "zod";
import { signup, ApiError } from "@/lib/api/auth";

const signupSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    terms: z.literal(true, { message: "You must agree to the terms" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FieldErrors = Partial<
  Record<
    "fullName" | "email" | "password" | "confirmPassword" | "terms",
    string
  >
>;

function passwordStrength(pw: string): {
  filled: number;
  label: string;
  color: string;
} {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { filled: 0, label: "", color: "" },
    { filled: 1, label: "Weak", color: "text-error" },
    { filled: 2, label: "Medium strength", color: "text-warning-amber" },
    { filled: 3, label: "Strong", color: "text-success" },
    { filled: 4, label: "Very strong", color: "text-success" },
  ];
  return levels[score];
}

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const strength = passwordStrength(password);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const result = signupSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
      terms,
    });

    if (!result.success) {
      const errors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await signup({ email, password, fullName });
      navigate("/verify-email", { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        if (
          err.status === 400 &&
          /already|exists|registered/i.test(err.message)
        ) {
          setFieldErrors((prev) => ({
            ...prev,
            email: "An account with this email already exists",
          }));
        } else {
          setFormError(err.message);
        }
      } else {
        setFormError("Signup failed, please try again");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full">
      <div className="hidden lg:flex lg:w-[45%] bg-primary relative items-center justify-center overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container opacity-20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-container opacity-10 blur-[100px]" />
        <div className="relative z-10 w-full max-w-lg px-12 text-center flex flex-col items-center">
          <div className="mb-12 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-on-primary" size={48} />
          </div>
          <h1 className="text-headline-md text-on-primary mb-4">
            Manage your properties with confidence
          </h1>
          <p className="text-body-md text-on-primary-container leading-relaxed">
            Join landlords who've simplified rent collection and maintenance
            tracking.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-[55%] bg-surface-container-lowest flex flex-col items-center justify-center px-4 md:px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <KeyRound className="text-primary" size={28} />
              <span className="text-headline-sm font-bold text-primary tracking-tight">
                Keystead
              </span>
            </div>
            <h2 className="text-[28px] font-bold text-primary leading-tight mb-1">
              Create your account
            </h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Start managing your properties in minutes.
            </p>
          </div>

          {formError && (
            <p
              className="mb-4 text-body-sm text-error flex items-center gap-1"
              role="alert"
            >
              <AlertCircle size={16} /> {formError}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="text-[13px] font-medium text-on-surface"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Whitfield"
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.fullName && (
                <p className="text-[12px] text-error mt-1">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="text-[13px] font-medium text-on-surface"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className={`w-full h-11 px-4 rounded-lg border outline-none transition-all text-[15px] placeholder:text-outline ${
                  fieldErrors.email
                    ? "border-error focus:ring-2 focus:ring-error/20 bg-error-container/10"
                    : "border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                }`}
              />
              {fieldErrors.email && (
                <p className="text-[12px] text-error mt-1 flex items-center gap-1">
                  <AlertCircle size={14} /> {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="text-[13px] font-medium text-on-surface"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-4 pr-11 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-surface-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div className="pt-2">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i < strength.filled
                            ? "bg-current"
                            : "bg-surface-container"
                        } ${strength.color}`}
                      />
                    ))}
                  </div>
                  <span className={`text-[12px] font-medium ${strength.color}`}>
                    {strength.label}
                  </span>
                </div>
              )}
              {fieldErrors.password && (
                <p className="text-[12px] text-error mt-1">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="confirmPassword"
                className="text-[13px] font-medium text-on-surface"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.confirmPassword && (
                <p className="text-[12px] text-error mt-1">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                id="terms"
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label
                htmlFor="terms"
                className="text-[13px] text-surface-on-surface-variant leading-tight"
              >
                I agree to the{" "}
                <a className="text-primary underline" href="#">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="text-primary underline" href="#">
                  Privacy Policy
                </a>
              </label>
            </div>
            {fieldErrors.terms && (
              <p className="text-[12px] text-error -mt-4">
                {fieldErrors.terms}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all text-[15px] shadow-sm disabled:opacity-60"
            >
              {submitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-body-sm text-surface-on-surface-variant">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
```

`/frontend/src/pages/Login.tsx`:

```tsx
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    navigate(user.role === "tenant" ? "/portal" : "/dashboard", {
      replace: true,
    });
  }, [user, navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch {
      setError("Incorrect email or password. Please try again.");
      setSubmitting(false);
      return;
    }
    setSubmitting(false);
  }

  return (
    <main className="flex min-h-screen w-full">
      <div className="hidden lg:flex lg:w-[45%] bg-primary-container relative items-center justify-center overflow-hidden p-12 text-center">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col items-center max-w-md">
          <div className="mb-12 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h1 className="text-headline-md text-white mb-4">Welcome back</h1>
          <p className="text-body-md text-on-primary-container/90 leading-relaxed">
            Log in to manage your properties or pay your rent. Access all your
            real estate tools in one secure dashboard.
          </p>
        </div>
        <div className="absolute bottom-6 text-on-primary-container/50 text-label-sm">
          Keystead Property Management © 2026
        </div>
      </div>

      <div className="w-full lg:w-[55%] bg-surface-container-lowest flex flex-col items-center justify-center px-4 md:px-6 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-2">
            <KeyRound className="text-primary" size={28} />
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-headline-md text-primary mb-1">
              Log in to Keystead
            </h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Enter your details to access your account
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-error-container/40 border-l-[3px] border-error p-4 rounded-lg mb-6">
              <AlertCircle className="text-error shrink-0" size={20} />
              <span className="text-body-sm text-error font-medium">
                {error}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="text-[13px] font-medium text-on-surface"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-12 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="password"
                  className="text-[13px] font-medium text-on-surface"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-primary underline hover:text-primary-container transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-12 px-4 pr-11 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-surface-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label
                htmlFor="remember"
                className="text-[13px] text-surface-on-surface-variant"
              >
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 bg-primary text-on-primary font-bold rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all shadow-sm disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="mt-8 pt-6 border-t border-outline-variant text-center text-body-sm text-surface-on-surface-variant">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-bold underline hover:text-primary-container"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
```

`/frontend/src/pages/ForgotPassword.tsx`:

```tsx
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";
import { forgotPassword } from "@/lib/api/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await forgotPassword({ email });
    } catch {
      // Backend intentionally returns 200 regardless (no email enumeration),
      // so any network-level failure still shows the same confirmation state.
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row bg-surface">
      <section className="hidden md:flex md:w-[45%] bg-primary-container relative items-center justify-center p-12 text-center overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary-container opacity-10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary opacity-10 rounded-full blur-[120px]" />
        <div className="relative z-10 flex flex-col items-center max-w-sm">
          <div className="mb-8 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h2 className="text-headline-md text-white mb-2">
            Forgot your password?
          </h2>
          <p className="text-body-md text-on-primary-container/90">
            No worries, we'll help you reset it
          </p>
        </div>
      </section>

      <section className="w-full md:w-[55%] bg-surface-container-lowest flex items-center justify-center px-4 md:px-6 py-12">
        <div className="w-full max-w-[440px] flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Link
              to="/login"
              className="group inline-flex items-center gap-1 text-surface-on-surface-variant text-label-md hover:text-primary transition-colors w-fit"
            >
              <ArrowLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to login
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
                <KeyRound className="text-white" size={20} />
              </div>
              <span className="text-headline-sm text-primary tracking-tight">
                Keystead
              </span>
            </div>
          </div>

          {!submitted ? (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-headline-md text-primary mb-2">
                  Reset your password
                </h1>
                <p className="text-body-sm text-surface-on-surface-variant max-w-[340px]">
                  Enter the email associated with your account and we'll send
                  you a link to reset your password
                </p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-label-md text-on-surface"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 px-4 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full bg-primary text-on-primary font-semibold rounded-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-all disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-8">
              <div className="w-14 h-14 bg-tertiary-fixed rounded-full flex items-center justify-center">
                <CheckCircle2
                  className="text-on-tertiary-fixed-variant"
                  size={32}
                />
              </div>
              <div>
                <h2 className="text-headline-sm text-primary mb-2">
                  Check your email
                </h2>
                <p className="text-body-sm text-surface-on-surface-variant max-w-[320px] mx-auto">
                  If an account exists for{" "}
                  <span className="font-semibold">{email}</span>, we've sent a
                  password reset link. It may take a few minutes to arrive.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-center pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-1 text-primary text-label-md hover:underline"
            >
              <ArrowLeft size={18} />
              Back to log in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
```

`/frontend/src/pages/ResetPassword.tsx` (FIXED — `useMemo(readAccessToken, [])`
passed a named function reference, which this project's ESLint
`react-hooks` rule rejects; wrapped in an inline arrow instead):

```tsx
import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";
import { resetPassword } from "@/lib/api/auth";
import { ApiError } from "@/lib/apiClient";

function passwordStrength(pw: string): {
  filled: number;
  label: string;
  color: string;
} {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { filled: 0, label: "", color: "" },
    { filled: 1, label: "Weak", color: "text-error" },
    { filled: 2, label: "Medium strength", color: "text-warning-amber" },
    { filled: 3, label: "Strong", color: "text-success" },
    { filled: 4, label: "Very strong", color: "text-success" },
  ];
  return levels[score];
}

function readAccessToken(): string | null {
  const hash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : window.location.hash;
  const hashParams = new URLSearchParams(hash);
  const fromHash = hashParams.get("access_token");
  if (fromHash) return fromHash;
  const queryParams = new URLSearchParams(window.location.search);
  return queryParams.get("access_token");
}

export default function ResetPassword() {
  const navigate = useNavigate();
  const accessToken = useMemo(() => readAccessToken(), []);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const strength = passwordStrength(newPassword);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!accessToken) return;
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword({ accessToken, newPassword });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Failed to reset password",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full overflow-hidden bg-surface">
      <section className="hidden md:flex md:w-[45%] bg-primary-container relative flex-col items-center justify-center p-12 text-center overflow-hidden">
        <div className="relative z-10 flex flex-col items-center max-w-md">
          <div className="mb-8 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h1 className="text-headline-md text-white mb-2">Almost there</h1>
          <p className="text-body-md text-on-primary-container/80">
            Choose a new password for your account
          </p>
        </div>
        <div className="absolute bottom-8 text-on-primary-container/40 text-label-sm uppercase tracking-widest">
          Professional Property Management
        </div>
      </section>

      <section className="w-full md:w-[55%] bg-surface flex items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-[400px] flex flex-col gap-8">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <KeyRound className="text-white" size={24} />
              </div>
              <span className="text-headline-md text-primary tracking-tight">
                Keystead
              </span>
            </div>
            {accessToken && (
              <div>
                <h2 className="text-headline-md text-primary-container">
                  Set a new password
                </h2>
                <p className="text-body-sm text-outline mt-1">
                  Your new password must be at least 8 characters
                </p>
              </div>
            )}
          </div>

          {!accessToken ? (
            <div className="bg-error-container/40 border border-error rounded-lg p-4 flex items-start gap-2">
              <AlertCircle className="text-error shrink-0" size={20} />
              <div className="text-body-sm text-error">
                This link has expired or is invalid.
                <Link
                  to="/forgot-password"
                  className="block md:inline-block font-semibold underline ml-0 md:ml-1"
                >
                  Request new link
                </Link>
              </div>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-error-container/40 border border-error rounded-lg p-3 flex items-center gap-2">
                  <AlertCircle className="text-error shrink-0" size={18} />
                  <span className="text-body-sm text-error">{error}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="new_password"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="new_password"
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full h-11 px-4 pr-11 border border-outline-variant rounded-lg bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {newPassword && (
                    <div className="flex flex-col gap-1 mt-1">
                      <div className="flex gap-1">
                        {[0, 1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full ${
                              i < strength.filled
                                ? "bg-current"
                                : "bg-surface-container"
                            } ${strength.color}`}
                          />
                        ))}
                      </div>
                      <span className={`text-label-sm ${strength.color}`}>
                        {strength.label}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="confirm_password"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm_password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full h-11 px-4 border border-outline-variant rounded-lg bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-primary-container text-white font-bold rounded-lg hover:bg-primary transition-all shadow-sm active:scale-[0.98] mt-2 disabled:opacity-60"
                >
                  {submitting ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}

          <div className="text-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-1 text-secondary text-label-md hover:text-primary transition-colors"
            >
              <ArrowLeft size={18} />
              Back to login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
```

`/frontend/src/pages/VerifyEmail.tsx`:

```tsx
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const COOLDOWN_SECONDS = 47;

export default function VerifyEmail() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const canResend = secondsLeft <= 0;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface-container-lowest relative overflow-hidden">
      <header className="fixed top-0 left-0 right-0 h-20 px-6 flex items-center justify-center pointer-events-none">
        <span className="text-headline-md text-primary font-bold opacity-20">
          Keystead
        </span>
      </header>

      <main className="w-full max-w-[440px] bg-surface-container-lowest shadow-[0_10px_25px_rgba(0,0,0,0.08)] rounded-xl p-8 md:p-12 flex flex-col items-center text-center">
        <div className="w-[72px] h-[72px] bg-brand-navy-light rounded-full flex items-center justify-center mb-6">
          <Mail className="text-primary" size={32} />
        </div>

        <h1 className="text-headline-md text-primary mb-2">
          Verify your email
        </h1>
        <p className="text-body-sm text-surface-on-surface-variant mb-8">
          We've sent a verification link to{" "}
          <span className="font-semibold text-on-surface">
            {user?.email ?? "your email"}
          </span>
          . Click the link in that email to activate your account.
        </p>

        <div className="w-full space-y-6">
          <button
            disabled={!canResend}
            className={`w-full h-11 rounded-lg text-label-md font-semibold transition-all duration-300 ${
              canResend
                ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.98] cursor-pointer"
                : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
            }`}
          >
            {canResend
              ? "Resend Email"
              : `Resend Email (${minutes}:${seconds < 10 ? "0" : ""}${seconds})`}
          </button>

          <div className="pt-1">
            <button
              onClick={handleLogout}
              className="text-[13px] text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary-fixed/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-fixed/30 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
```

`/frontend/src/routes/publicRoutes.tsx`:

```tsx
import { Route } from "react-router-dom";
import Login from "@/pages/Login";
import Landing from "@/pages/Landing";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import VerifyEmail from "@/pages/VerifyEmail";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
      <p>{label}</p>
    </div>
  );
}

export function PublicRoutes() {
  return (
    <>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route
        path="/accept-invite"
        element={<Placeholder label="Accept Invite" />}
      />
      <Route path="/listings/:id" element={<Placeholder label="Listing" />} />
      <Route path="/apply/:token" element={<Placeholder label="Apply" />} />
      <Route path="*" element={<Placeholder label="404 — Not Found" />} />
    </>
  );
}
```

[New/changed in 7.17.2–7.20.1 batch:]

- `backend/src/controllers/paymentController.ts` — added `listLeasePayments`
  (GET /leases/:leaseId/payments — same access rule as the other lease-scoped
  payment actions) and `listPayments` (GET /payments?propertyId=&unitId=&status=&page=&pageSize=
  — paginated/filterable read-side counterpart to the existing summary/export
  endpoints, same `resolveAccessibleLeaseIds` scoping). Both fill the same
  category of gap as the earlier missing `GET /units/:id`.
- `backend/src/routes/payments.ts` — full rewrite, adds `router.get("/", ...)`
  and `leasePaymentsRouter.get("/", ...)`.
- `frontend/src/lib/api/leases.ts` — added `Payment`/`PaymentType`/`PaymentMethod`/
  `PaymentStatus` types and `getLeasePayments(leaseId)` typed client.
- `frontend/src/lib/api/payments.ts` — full rewrite. Adds `PaymentWithLeaseInfo`,
  `listPayments(...)`, `getPaymentsExportUrl(...)` (opened directly via
  `window.open` rather than through `apiClient`, since the export endpoint
  returns a CSV file stream, not JSON), and `createManualPayment(leaseId, payload)`.
- `frontend/src/pages/LeaseDetail.tsx` — full rewrite from 7.17.1's mock-data
  version (7.17.2–7.17.4). Wired to `getLease`, `getLeasePayments`,
  `getLeaseDocument`; lease-progress percentage is now computed from real
  `startDate`/`endDate` instead of the mock's hardcoded 58%. "..." menu wires
  `terminateLease`/`renewLease` behind a lightweight inline confirm banner
  (a fuller `AnimatedModal` confirmation is deferred to 12.4.3, already on the
  checklist, so this isn't duplicated work). Opens the new `RecordPaymentModal`.
- `frontend/src/components/modals/RecordPaymentModal.tsx` — new file
  (7.18.1–7.18.3, all three folded into one file since they're the same
  component). Amount/method/type/date/notes fields, wired to
  `createManualPayment` → `POST /leases/:leaseId/payments/manual`, calls an
  `onRecorded` callback so the ledger refreshes without a page reload.
  `h-full`/no-rounding below `sm:` makes it a full-screen sheet on mobile by
  default rather than needing a separate responsive pass.
- `frontend/src/pages/PaymentsOverview.tsx` — new file (7.19.1–7.19.3).
  Stat row (collected/overdue/expected) wired to `getPaymentsSummary`,
  paginated transaction table wired to the new `listPayments`, property filter
  - status pills (All/Paid/Overdue/Pending — Overdue/Pending are both
    server-side PENDING, narrowed further client-side by due-date), Export CSV
    opens `getPaymentsExportUrl` in a new tab.
- `frontend/src/pages/MaintenanceQueue.tsx` — new file (7.20.1 only — desktop
  layout with **mock data**, matching design). Filter toolbar (property/priority
  dropdowns + status pills), ticket table, stats row. Wiring to
  `GET /maintenance-requests` is 7.20.2, next up.
- `frontend/src/routes/landlordRoutes.tsx` — `/payments` and `/maintenance`
  now render `PaymentsOverview` and `MaintenanceQueue` instead of `Placeholder`.

[New/changed in 7.20.2–7.23.2 batch, plus the two render-error fixes reported at session start:]

- `frontend/src/components/modals/RecordPaymentModal.tsx` — bug fix. The
  "reset form on open" logic previously read `ref.current` during render
  (React now flags this even for the documented "derive state from a prop
  transition" pattern). Replaced the `useRef`-based `wasOpen` with a
  `useState`-based `wasOpen`/`setWasOpen` pair — same behavior, but the
  comparison/write happens through state instead of a ref during render.
- `frontend/src/pages/LeaseDetail.tsx` — bug fix. The effect previously
  called an unguarded async `load()` whose `setState` calls could resolve
  after being superseded, triggering React's "setState synchronously within
  an effect" warning. Refactored into a `reload(id, cancelledRef)` helper
  guarded by a `cancelled` flag (same pattern already used in
  `LeasesList.tsx`), called from the effect on `id` change and reused by the
  manual `load()` wrapper that terminate/renew/record-payment actions call.
- `backend/src/controllers/maintenanceController.ts` — `listMaintenanceRequests`
  now `include`s `unit` (with `property`), `tenant`, `assignedToUser`, and a
  `_count.photos`, via a shared `maintenanceListInclude` const — previously
  returned bare rows with no joined data, which the Maintenance Queue table
  needs. Added `getMaintenanceRequest` (GET single ticket, includes photos +
  comments with author) for the new Maintenance Detail page. Status/assign
  updates now also return the same included shape.
- `backend/src/routes/maintenance.ts` — added `router.get("/:id", requireAuth, getMaintenanceRequest)`.
- `frontend/src/lib/api/maintenance.ts` — new file. `MaintenanceRequest`/
  `MaintenanceComment`/`MaintenancePhoto` types, `listMaintenanceRequests`,
  `getMaintenanceRequest`, `updateMaintenanceStatus`, `addMaintenanceComment`
  typed clients.
- `frontend/src/pages/MaintenanceQueue.tsx` — rewritten (7.20.2 wiring +
  7.20.3 responsive in this batch). Property/priority dropdown filters +
  status pill tabs, wired to real `listMaintenanceRequests`; row click
  navigates to `/maintenance/:id`. Desktop table / mobile stacked cards with
  priority+status badges up top. Stats row's Open Cases/In Progress are now
  computed from real data; Avg Resolution Time/Tenant Satisfaction remain
  `—` placeholders (no backing metric yet — see Known Issues).
- `frontend/src/pages/MaintenanceDetailLandlord.tsx` — new file (7.21.1
  desktop mock → 7.21.2 wired → 7.21.3 responsive, all in this batch).
  Ticket header with priority/status badges, photo gallery (horizontal
  scroll), comment thread, status dropdown (PATCH, notifies tenant per
  4.10.1), comment composer (POST, appends to thread without reload). Mobile:
  sidebar (status/tenant) moves above the ticket body, comment input becomes
  a sticky bottom bar.
- `frontend/src/routes/landlordRoutes.tsx` — `/maintenance/:id` now renders
  `MaintenanceDetailLandlord` instead of the `Placeholder`; `/tenants` now
  renders `TenantDirectory`; `/tenants/:id` now renders `TenantDetail`.
- `backend/src/controllers/tenantController.ts` — `listTenants` now also
  selects each lease's `PENDING` payments and returns a computed `balance`
  field (needed for Tenant Directory's balance column, which had no backing
  data before). Added `getTenantDetail` (GET single tenant — profile, active
  lease, full payment history, maintenance history — scoped to the caller's
  accessible properties) for the new Tenant Detail page.
- `backend/src/routes/tenants.ts` — added `router.get("/:id", requireAuth, getTenantDetail)`.
- `frontend/src/lib/api/tenants.ts` — `Tenant` interface gains `balance:
number`. Added `TenantDetail`/`TenantPayment`/`TenantMaintenanceRequest`
  types and `getTenantDetail(id)` typed client.
- `frontend/src/pages/TenantDirectory.tsx` — new file (7.22.1 desktop mock →
  7.22.2 wired → 7.22.3 responsive, all in this batch). Debounced name
  search, wired to real `listTenants`; balance cell shows real computed
  value (amber if outstanding, green "Paid" if zero). Desktop table / mobile
  avatar+name+unit+balance cards.
- `frontend/src/pages/TenantDetail.tsx` — new file (7.23.1 desktop mock →
  7.23.2 wired, in this batch; 7.23.3 responsive pass is next up). Profile/
  contact/current-lease sidebar, Payment History / Maintenance History tabs,
  wired to real `getTenantDetail`.

### 7.23.3–7.26.2 batch — authoritative current file contents

- `frontend/src/pages/TenantDetail.tsx` — updated (7.23.3). Tab bar now
  `overflow-x-auto` with `min-h-[44px]` touch targets; both Payment History
  and Maintenance History tables gained a `sm:hidden` stacked-card fallback
  alongside the existing `hidden sm:block` table, matching the
  desktop-table/mobile-card pattern already used in PaymentsOverview.tsx.
- `frontend/src/lib/api/team.ts` — new. `TeamMember`/`PropertyManagerStatus`
  types, `listTeam()` (`GET /team`), `revokeTeamMember(id)`
  (`PATCH /team/:id/revoke`) — both against the pre-existing
  `teamController.ts` endpoints, no backend changes needed.
- `frontend/src/components/modals/InviteManagerModal.tsx` — new. Email +
  multi-select property checklist inside `AnimatedModal`; loops
  `inviteManager(propertyId, email)` once per selected property since the
  existing `POST /properties/:id/invite-manager` endpoint is single-property,
  email-only (no `fullName` field — intentionally dropped from this modal
  rather than collected-and-discarded).
- `frontend/src/pages/Team.tsx` — new (7.24.1 desktop → 7.24.3 wired →
  7.24.4 responsive, all in this batch). Stat cards (total/active/pending),
  team table wired to `listTeam`, revoke via row menu, mobile stacked-card
  fallback below `md`.
- `frontend/src/lib/api/reports.ts` — new. `IncomeByPropertyMonth`/
  `ReportsResponse` types, `getReports(months)` (`GET /reports?months=`)
  against the pre-existing `reportController.ts`.
- `frontend/src/pages/Reports.tsx` — new (7.25.1 desktop → 7.25.2 wired →
  7.25.3 responsive, all in this batch). Added `recharts` dependency. Month
  range selector (3/6/12mo), stat cards (total income/delinquency
  rate/properties reporting), income trend `LineChart`, income-by-property
  `BarChart` (latest month in range), client-side CSV export. Grids collapse
  `sm:grid-cols-3 → grid-cols-1` and `lg:grid-cols-2 → grid-cols-1`; charts
  use `ResponsiveContainer` so no separate responsive pass was needed.
- `frontend/src/lib/api/auth.ts` — updated. Added `updateProfile(payload)`
  (`PATCH /auth/me`) and `changePassword(newPassword)`
  (`POST /auth/change-password`) plus their response types.
- `frontend/src/pages/AccountSettings.tsx` — new (7.26.1 desktop →
  7.26.2 wired, in this batch; 7.26.3 responsive pass is next up). Left
  sub-nav (Account/Notifications), avatar + profile form wired to
  `updateProfile`, change-password form wired to `changePassword`.
- `backend/src/controllers/authController.ts` — updated. Added
  `updateProfileSchema`/`updateProfile` (updates `fullName`/`phone` on the
  authenticated user) and `changePasswordSchema`/`changePassword` (calls
  `supabaseAdmin.auth.admin.updateUserById`, same mechanism `resetPassword`
  already uses elsewhere in this file — no "current password" re-check, by
  design, consistent with existing patterns).
- `backend/src/routes/auth.ts` — updated. Added
  `router.patch("/me", requireAuth, validate(updateProfileSchema), updateProfile)`
  and
  `router.post("/change-password", requireAuth, validate(changePasswordSchema), changePassword)`.
- `frontend/src/routes/landlordRoutes.tsx` — updated. Replaced the `/team`,
  `/reports`, and `/settings/profile` `Placeholder` routes with `Team`,
  `Reports`, and `AccountSettings` respectively. `/settings/notifications`
  intentionally left as `Placeholder` — that's 7.27.1, not in this batch.
- `frontend/package.json` — updated. Added `recharts` (used by
  `Reports.tsx`'s trend/by-property charts).

### 7.26.3–7.31.1 batch — authoritative current file contents

- `frontend/src/pages/AccountSettings.tsx` — updated (7.26.3). Confirmed the
  sub-nav's existing `flex md:flex-col` layout already satisfied the
  horizontal-tab-bar requirement; added `aria-current="page"` to the active
  link (real accessibility gap, not busywork) rather than a no-op change.
- `backend/prisma/schema.prisma` — updated. Added
  `notificationPreferences Json @default(...) @map("notification_preferences")`
  to `User`, defaulting all six categories to `true`. Migration:
  `add_notification_preferences`.
- `backend/src/controllers/notificationController.ts` — updated. Added
  `getNotificationPreferences`/`updateNotificationPreferences` (merge-patch
  semantics — a partial body only overwrites the keys sent) plus
  `updateNotificationPreferencesSchema` and the `NOTIFICATION_PREFERENCE_KEYS`
  const.
- `backend/src/routes/notifications.ts` — updated. Added
  `GET /notifications/preferences` and
  `PATCH /notifications/preferences` (validated, `requireAuth`).
- `frontend/src/lib/api/notifications.ts` — new. `NotificationPreferences`
  type + `getNotificationPreferences`/`updateNotificationPreferences`
  (7.27.2), and `AppNotification` type + `listNotifications`/
  `markNotificationRead`/`markAllNotificationsRead` (7.28.2) in the same
  file since both are small and share the one `/notifications` resource.
- `frontend/src/pages/NotificationSettings.tsx` — new (7.27.1 desktop →
  7.27.2 wired → 7.27.3 responsive, all in this batch). Master email toggle
  dims/disables the category toggles below it when off; built a local
  `ToggleSwitch` component (no shadcn Switch existed in the repo) with a
  44×28px hit target; optimistic update with rollback-on-error via toast.
- `frontend/src/components/layout/NotificationsPanel.tsx` — new (7.28.1
  build → 7.28.2 wired → 7.28.3 responsive, all in this batch). Bell button
  with unread-dot badge, 60s polling (no websocket in the stack), dropdown
  on `sm:` and up / full-screen with backdrop + close button below `sm:`.
  Notification row text reads `payload.message` with a humanized-`type`
  fallback since `payload` has no fixed shape in the schema.
- `frontend/src/components/layout/TopNavBar.tsx` — updated. Swapped the
  static non-functional bell button for `<NotificationsPanel />`.
- `frontend/src/lib/api/dashboard.ts` — updated. Added
  `TenantDashboardData`/`TenantDashboardLease` types and
  `getTenantDashboard()` (`GET /dashboard/tenant`, controller already
  existed server-side, just had no frontend client yet).
- `frontend/src/pages/TenantDashboard.tsx` — new (7.29.1 desktop → 7.29.2
  wired → 7.29.3 responsive, all in this batch). Balance/lease/maintenance
  cards `grid-cols-1 md:grid-cols-2`. "Recent activity" card is derived
  client-side from `balance`/`lease` fields (marked with a `TODO` comment)
  since no activity-log endpoint exists yet — flagged in Section 16.
- `frontend/src/pages/TenantLeaseView.tsx` — new (7.30.1 desktop → 7.30.2
  wired → 7.30.3 responsive, all in this batch). Reuses
  `getTenantDashboard()`'s `lease` object rather than adding a redundant
  `/leases/mine` endpoint. Landlord contact card shows a generic
  "message through Maintenance" prompt instead of fabricated contact
  details — real contact info isn't in any current API response (Section 16).
- `frontend/src/routes/tenantRoutes.tsx` — updated. Replaced the `/portal`
  and `/portal/lease` `Placeholder` routes with `TenantDashboard` and
  `TenantLeaseView`. Payments/Maintenance/Settings routes intentionally
  left as `Placeholder` — later Phase 7 subtasks, not in this batch.
- `frontend/src/pages/LeaseSignature.tsx` — new (7.31.1 only — desktop
  layout with a working mouse-driven signature canvas; no backend call
  yet, that's 7.31.2 next). Not yet routed anywhere — no `/leases/:id/sign`
  route exists in `landlordRoutes.tsx`/`tenantRoutes.tsx` yet; add one when
  7.31.2 wires it up.

### 7.31.2–7.34.2 batch — authoritative current file contents

- `backend/src/controllers/leaseController.ts` — updated. Added `signLease`
  (POST /leases/:id/sign) + `signLeaseSchema`. Decodes a base64 PNG data URL
  from the signature canvas, uploads it via the existing `uploadBuffer`
  helper to a new `lease-signatures` bucket, generates a 1-year signed
  download URL (signatures are a permanent record, not a transient view —
  longer expiry than the 1hr default used elsewhere), and creates a
  `LeaseSignature` row with IP captured from `x-forwarded-for`/socket.
  "Signed status" is derived by checking for existing signature rows —
  no boolean field was added to `Lease` itself.
- `backend/src/routes/leases.ts` — updated. Added
  `POST /:id/sign` (`requireAuth`, validated).
- `frontend/src/lib/api/leases.ts` — updated. Added `signLease(leaseId, dataUrl)`
  and `createStripePaymentIntent(leaseId, {amount?, paymentId?})` typed
  clients alongside the existing lease functions.
- `frontend/src/pages/LeaseSignature.tsx` — updated (7.31.2 wired + 7.31.3
  responsive, both in this batch). `handleSubmit` now calls `signLease` with
  `canvas.toDataURL("image/png")`. Added touch handlers
  (`onTouchStart`/`onTouchMove`/`onTouchEnd`) alongside the existing mouse
  handlers, both routed through one `getCanvasCoords` that maps CSS pixels
  to the canvas's fixed 2x backing-store resolution — keeps drawing accurate
  at any CSS width down to 375px without a resize-observer.
- `frontend/src/pages/TenantPayments.tsx` — new (7.32.1 desktop → 7.32.2
  wired → 7.32.3 responsive, all in this batch). Balance card + payment
  history list, reusing `getTenantDashboard()` for the lease/balance and
  the existing `getLeasePayments(leaseId)` for history — no new backend
  needed. Per-payment "receipt link" from the original design isn't wired
  (no receipt endpoint exists — Section 16); shows a status badge instead.
- `frontend/package.json` — updated. Added `@stripe/react-stripe-js` and
  `@stripe/stripe-js` (not previously installed on the frontend despite the
  backend already having Stripe wired since Phase 4).
- `frontend/src/pages/MakePayment.tsx` — new (7.33.1 desktop → 7.33.2 wired
  → 7.33.3 responsive, all in this batch). Fetches a Stripe PaymentIntent
  via `createStripePaymentIntent` on mount, renders Stripe's `PaymentElement`
  inside `<Elements>`, confirms with `stripe.confirmPayment` and a
  `return_url` back to `/portal/payments/success`. Card/ACH tabs are a
  visual grouping only — `PaymentElement` handles both internally, both
  tabs currently mount the same instance (flagged in Section 16 if true
  method-specific UI is wanted later).
- `frontend/src/pages/PaymentSuccess.tsx` — new (7.34.1 + 7.34.2, single
  centered card, no separate responsive pass needed — same
  `max-w mx-auto` pattern as other single-card screens in the repo).
- `frontend/src/routes/tenantRoutes.tsx` — updated. Replaced the
  `/portal/payments`, `/portal/payments/pay` `Placeholder` routes with real
  components, added `/portal/payments/success` and
  `/portal/lease/:id/sign`. Maintenance/Settings routes remain `Placeholder`
  — later Phase 7 subtasks.
- `frontend/.env.example` — updated. Added `VITE_STRIPE_PUBLISHABLE_KEY=`
  (frontend counterpart to the backend's existing Stripe secret key entry).

### 7.35.1–7.38.1 batch — authoritative current file contents

- `frontend/src/lib/api/maintenance.ts` — updated. Added
  `createMaintenanceRequest` and `addMaintenancePhoto` typed clients
  (backend endpoints already existed since 4.9.1/4.9.3, just had no
  frontend callers yet).
- `frontend/src/pages/TenantMaintenanceList.tsx` — new (7.35.1 desktop →
  7.35.2 wired → 7.35.3 responsive, all in this batch). Calls
  `listMaintenanceRequests()` with no filters — the controller already
  scopes to `tenantId: user.id` server-side for TENANT role, so no
  client-side filtering needed.
- `frontend/src/lib/uploadFile.ts` — new. Shared client-side upload helper:
  requests a signed upload URL from the existing `POST /uploads/signed-url`
  endpoint, uploads directly to Supabase Storage via
  `supabase.storage.uploadToSignedUrl`, returns a public URL. Reusable for
  any future photo/file upload (listing photos, etc.), not just maintenance.
  Assumes `maintenance-photos` is a **public** bucket — flagged in Section 16
  since bucket visibility was never specified.
- `frontend/src/pages/SubmitMaintenanceRequest.tsx` — new (7.36.1 desktop →
  7.36.2 wired → 7.36.3 responsive, all in this batch). Priority chip
  selector, photo picker with `capture="environment"` for direct rear-camera
  access on mobile, sequential photo upload with per-file failure isolation
  (a failed photo doesn't lose the ticket). Single-column at every
  breakpoint by construction.
- `frontend/src/pages/MaintenanceDetailTenant.tsx` — new (7.37.1 desktop →
  7.37.2 wired → 7.37.3 responsive, all in this batch). Status progress
  bar (4-step dot/line), description + photo thumbnails, comment thread.
  Comment input is duplicated (once inline for `md:` and up, once
  `fixed bottom-16` for mobile) rather than conditionally repositioned —
  simpler than a single element with responsive `position` juggling.
  `bottom-16` offset assumes `TenantBottomTabBar`'s height from
  `TenantLayout`'s `pb-20`; flagged in Section 16 as needing verification
  against the real component.
- `frontend/src/pages/TenantAccountSettings.tsx` — new (7.38.1 desktop
  layout only — wiring is 7.38.2, next up). Profile fields, emergency
  contact section (UI only, no backend field exists — Section 16), email
  notifications toggle (local state only, not yet connected to the real
  `notificationPreferences.masterEmail` from 7.27.x — will resolve when
  7.38.2 wires this properly), logout button.
- `frontend/src/routes/tenantRoutes.tsx` — updated. All tenant routes now
  point to real pages — the `Placeholder` component and its remaining
  usages are fully removed from this file.

### 7.38.2–7.41.2 batch — authoritative current file contents

- `backend/prisma/schema.prisma` — updated. Added
  `emergencyContactName String? @map("emergency_contact_name")` and
  `emergencyContactPhone String? @map("emergency_contact_phone")` to `User`.
  Migration: `add_emergency_contact`.
- `backend/src/controllers/authController.ts` — updated.
  `updateProfileSchema`/`updateProfile` now accept and persist
  `emergencyContactName`/`emergencyContactPhone` alongside the existing
  `fullName`/`phone`.
- `frontend/src/lib/api/auth.ts` — updated. `updateProfile`'s payload type
  extended with the two emergency-contact fields.
- `frontend/src/pages/TenantAccountSettings.tsx` — updated (7.38.2 wired +
  7.38.3 responsive, both in this batch). Profile form now saves for real;
  "Email notifications" toggle reads/writes the shared
  `notificationPreferences.masterEmail` via the existing
  `getNotificationPreferences`/`updateNotificationPreferences` clients
  instead of the local-only state from last batch — resolves the
  disconnected-toggle gap flagged previously. Already `max-w-[560px]
mx-auto` at every breakpoint, so 7.38.3 was verification-only.
- `frontend/src/lib/api/messages.ts` — new. `Message` type,
  `listMessages(leaseId)`, `sendMessage(leaseId, body)`,
  `markMessageRead(id)` against the existing
  `GET/POST /leases/:leaseId/messages` and `PATCH /messages/:id/read`.
- `frontend/src/pages/MessagesInbox.tsx` — new (7.39.1 desktop → 7.39.2
  wired → 7.39.3 responsive, all in this batch). Threads are derived
  client-side: `listLeases()` then per-lease `listMessages()` for a last-
  message preview + unread count — no "list threads" aggregate endpoint
  exists (Section 16, real N+1 at landlord/PM scale). Full-bleed list on
  mobile, bordered/rounded card list centered at `max-w-[720px]` on desktop;
  no true split-pane (each thread still navigates to its own route).
- `frontend/src/pages/MessageThread.tsx` — new (7.40.1 desktop → 7.40.2
  wired → 7.40.3 responsive, all in this batch). `fixed inset-0` full-
  screen takeover with back button below `md:`, reverts to an inline
  centered column at `md:` and up. Auto-marks the other party's unread
  messages read on open. Input bar respects
  `env(safe-area-inset-bottom)` for the iOS home indicator/keyboard.
- `backend/src/controllers/listingController.ts` — updated. Added
  `getListing` (authenticated single-listing fetch — didn't exist, only
  the public/published-only variant did) and `addListingPhoto` (the
  `ListingPhoto` model had zero controller/route support before this;
  `sortOrder` appends rather than defaulting to 0).
- `backend/src/routes/listings.ts` — full rewrite. Added
  `GET /:id` and `POST /:id/photos`.
- `frontend/src/lib/api/listings.ts` — new. `Listing`/`ListingPhoto` types,
  `getListing`, `createListing`, `updateListing`, `addListingPhoto`,
  `publishListing`, `unpublishListing` typed clients.
- `frontend/src/pages/EditListing.tsx` — new (7.41.1 desktop → 7.41.2
  wired, both in this batch; 7.41.3 responsive next). Live preview panel
  mirrors the public listing card shape. Photo upload reuses `uploadFile()`
  but points at the `maintenance-photos` bucket as a stopgap (marked with a
  `TODO` — Section 16) since no dedicated listing-photos bucket exists yet.

### 7.41.3–7.44.3 batch — authoritative current file contents

- `backend/src/controllers/leaseController.ts` — updated (bug fix). Added a
  shared `leaseInclude` (unit → property, tenant) to `listLeases` and
  `getLease` — the previous session's `MessagesInbox`/`MessageThread` had
  assumed `lease.unit`/`lease.tenant` existed on these responses; they
  didn't. Fixed at the source rather than patching around it in the
  frontend.
- `frontend/src/lib/api/leases.ts` — updated (bug fix). `Lease` interface
  now includes the real `unit`/`tenant` shape matching the fixed backend
  include.
- `frontend/src/lib/uploadFile.ts` — updated (lint fix). Replaced the
  `ALLOWED_BUCKETS` runtime array (used only for its type) with a plain
  `UploadBucket` string-literal union; removed the unused destructured
  `signedUrl`.
- `frontend/src/routes/messagingRoutes.tsx` — new. `MessagingRoutes()`
  following the same function-call convention as `PublicRoutes`/
  `LandlordRoutes`/`TenantRoutes` (the real `App.tsx` calls each as a
  function inside `<Routes>`, not as JSX components — corrected from an
  earlier instruction that assumed component-style usage). Registers
  `/messages` and `/messages/:leaseId` behind a bare `<ProtectedRoute>`
  (both roles need messaging).
- `frontend/src/App.tsx` — updated. Added `{MessagingRoutes()}` alongside
  the other three route groups.
- `frontend/src/pages/PublicListing.tsx` — new (7.42.1 desktop → 7.42.2
  wired → 7.42.3 responsive, all in this batch). Photo carousel with
  touch-swipe (via `useRef` for the swipe-start X coordinate — a plain
  object literal was tried first and correctly flagged by
  `react-hooks/immutability`, since it's recreated every render) and dot
  indicators, lead capture form against `POST /public/listings/:id/leads`.
- `frontend/src/lib/api/publicListings.ts` — new. `getPublicListing`,
  `submitListingLead` typed clients (no auth).
- `frontend/src/routes/publicRoutes.tsx` — updated. `/listings/:id` and
  `/apply/:token` now point to real components instead of `Placeholder`.
- `frontend/src/pages/ListingLeads.tsx` — new (7.43.1 desktop → 7.43.2
  wired → 7.43.3 responsive, all in this batch). Table on `md:` and up,
  stacked cards below it. "Grouped by unit" from the checklist doesn't
  apply — `GET /listings/:id/leads` is already scoped to one listing = one
  unit. "Convert to Application" button navigates to a placeholder route
  with no backing page or endpoint — flagged in Section 16, not a working
  feature yet.
- `frontend/src/routes/landlordRoutes.tsx` — full rewrite (bug fix +
  additions). Fixed `/settings/notifications`, which was still rendering
  `Placeholder` despite `NotificationSettings.tsx` existing since the
  7.27.x batch — an earlier session gave a route-merge instruction for
  this file without ever verifying against the real one. Added
  `/listings/new`, `/listings/:id/edit`, `/listings/:id/leads`.
- `frontend/src/lib/api/publicApplications.ts` — new. `getPublicApplication`,
  `submitApplication`, `ReferenceEntry` type (no auth).
- `frontend/src/pages/RentalApplication.tsx` — new (7.44.1 desktop → 7.44.2
  wired → 7.44.3 responsive, all in this batch). Multi-section form
  (personal/employment/references) with a repeatable reference list
  (add/remove rows). Confirmed against `applicationController.ts`'s own
  comments that the "token" is really just the unit's UUID reused, not a
  real single-use token — built against what exists, not what the
  checklist implied.

### 7.45.1–7.48.1 batch — authoritative current file contents (PHASE 7 COMPLETE)

- `backend/src/controllers/applicationController.ts` — updated. Added a
  `unit`/`property` include to `listApplications` (previously returned bare
  rows with no display info) and a new `getApplication` (single-fetch —
  didn't exist before; only list/status-update/convert touched an
  application by id).
- `backend/src/routes/applications.ts` — updated. Added `GET /:id`.
- `frontend/src/lib/api/applications.ts` — new. `RentalApplication` type,
  `listApplications`, `getApplication`, `updateApplicationStatus`,
  `convertApplicationToLease` typed clients.
- `frontend/src/pages/ApplicationsDashboard.tsx` — new (7.45.1 desktop →
  7.45.2 wired → 7.45.3 responsive, all in this batch). Stat cards
  (Pending/Approved/Rejected) computed from the current filtered list,
  filter pills, table on `md:` and up / stacked cards below it. Uses
  `error-red` for the Rejected badge — see the QA-pass note below.
- `frontend/src/pages/ApplicationDetail.tsx` — new (7.46.1 desktop → 7.46.2
  wired → 7.46.3 responsive, all in this batch). Personal/employment/
  references sections, Approve/Reject actions when `PENDING`, an inline
  lease-terms form that appears when `APPROVED` and submits to
  `convertApplicationToLease`. Actions stack full-width below `sm:`.
- `frontend/src/routes/landlordRoutes.tsx` — updated. Added
  `/applications`, `/applications/:id`, `/vendors`.
- `frontend/src/lib/api/vendors.ts` — new. `Vendor` type + full CRUD typed
  clients against the existing (already-built) vendor endpoints.
- `frontend/src/components/modals/AddVendorModal.tsx` — new. Single modal
  handles both create and edit (via an `editingVendor` prop), following
  `InviteManagerModal.tsx`'s `AnimatedModal` convention exactly.
- `frontend/src/pages/VendorDirectory.tsx` — new (7.47.1 desktop → 7.47.2
  wired → 7.47.3 responsive, all in this batch). Table on `md:` and up /
  stacked cards below it; relies on `AnimatedModal`'s own existing
  responsive dialog styling for the "modal to full-screen sheet" mobile
  requirement rather than adding bespoke breakpoint logic. Confirmed
  vendors are LANDLORD-only (not PM) directly from `vendorController.ts` —
  route currently only backend-enforces this (see Known Issues).
- **7.48.1 QA pass (code-level, not a live browser toggle):** audited every
  color token used across all Phase 7 files against `DESIGN_SYSTEM.md`'s
  light/dark CSS variable pairs. No raw/hardcoded colors found bypassing
  dark mode anywhere. Found one real drift: several earlier-session files
  used the Material `error` token where the codebase's dominant convention
  (confirmed in `MaintenanceQueue.tsx`, `RecordPaymentModal.tsx`, etc.) is
  the distinct custom `error-red` token for destructive/urgent UI. Exact
  find/replace fixes given for `TenantMaintenanceList.tsx`,
  `TenantDashboard.tsx`, `TenantPayments.tsx`, `NotificationsPanel.tsx`,
  `MessagesInbox.tsx`, `TenantAccountSettings.tsx` — apply these before
  moving on. All new files in this batch already use `error-red` correctly.
- **2026-07-29 (9.1.1–9.2.4):** Started Phase 9. Audited all six planned API
  client modules against the checklist spec before writing anything — found
  four of six (properties, units, leases, notifications) already fully
  correct from earlier phases. Filled two real gaps: `payments.ts` was
  missing `refundPayment` and `maintenance.ts` was missing
  `assignMaintenanceRequest`, even though both backend routes already
  existed. Built all four Phase-9.2 React Query hook modules
  (properties/units/leases/payments) with a consistent query-key-factory
  pattern and mutation-triggered invalidation.
- **2026-07-29 (9.3.1–9.6.2):** Audited the remaining ten Phase 9 subtasks
  before writing any code, per the same pattern as 9.1.x. Result: eight of
  ten were already fully wired to real endpoints during Phase 7 (page-build
  subtasks apparently did the wiring work already, not just mock UI) —
  `PropertyForm.tsx`, `CreateLease.tsx`, `RecordPaymentModal.tsx`,
  `SubmitMaintenanceRequest.tsx` (create + photo upload), `MakePayment.tsx`
  (Stripe Elements), `LeaseDetail.tsx`/`TenantLeaseView.tsx` (document
  download), and both dashboards all verified working with zero file
  changes needed. Discovered `frontend/src/lib/uploadFile.ts` already
  exists and generically handles the signed-URL upload flow the checklist
  assumed would need a new `uploads.ts` — so 9.5.2 needed no new file.
  Found one genuine blocker: 9.5.1 (property photo upload) cannot be done
  frontend-only — the `Property` model has no photo field and no
  `"property-photos"` storage bucket is whitelisted. Left it as the current
  subtask with a clear backend-first path rather than faking a workaround.

[New/changed in 9.1.1–9.2.4 batch:]

- `frontend/src/lib/api/properties.ts` — audited against 9.1.1's checklist
  spec (list/get/create/update/delete/archive). No changes: there is no
  `GET /properties/:id` on the backend, and `PropertyForm.tsx` already
  derives a single property from `listProperties()` client-side by design
  (see that file's own comment) — the "get" requirement is satisfied by that
  existing pattern, not a new endpoint/client function.
- `frontend/src/lib/api/units.ts`, `leases.ts`, `notifications.ts` — audited
  against 9.1.2/9.1.3/9.1.6. All already complete (confirmed each required
  function from the checklist exists and matches its backend route). No
  changes.
- `frontend/src/lib/api/payments.ts` — added `refundPayment(id, reason?)`,
  wrapping the existing but previously unwrapped `POST /payments/:id/refund`
  backend route (9.1.4).
- `frontend/src/lib/api/maintenance.ts` — added
  `assignMaintenanceRequest(id, assignedTo)`, wrapping the existing but
  previously unwrapped `POST /maintenance-requests/:id/assign` backend route
  (9.1.5).
- `frontend/src/hooks/queries/useProperties.ts` — new file (9.2.1).
  `useProperties`, `useProperty` (derived client-side, see note above),
  `useCreateProperty`/`useUpdateProperty`/`useDeleteProperty`/
  `useArchiveProperty`/`useInviteManager` mutations, all invalidating the
  properties list query on success.
- `frontend/src/hooks/queries/useUnits.ts` — new file (9.2.2). `useUnits`
  (scoped by `propertyId`, `enabled` guarded), `useUnit`, plus
  create/update/delete mutations invalidating the owning property's unit
  list (and the unit's own detail query on update).
- `frontend/src/hooks/queries/useLeases.ts` — new file (9.2.3). `useLeases`,
  `useLease`, `useLeaseDocument` (5min staleTime — signed URLs don't change
  often), `useCreateStripePaymentIntent`, plus
  create/terminate/renew/sign mutations invalidating lease queries.
- `frontend/src/hooks/queries/usePayments.ts` — new file (9.2.4).
  `usePayments`, `usePaymentsSummary`, `useCreateManualPayment` and the new
  `useRefundPayment` (wired to this batch's `refundPayment` client) — both
  mutations invalidate the payments list/summary and, for manual payments,
  the owning lease's detail query too, so `LeaseDetail.tsx`'s ledger will
  stay in sync once 9.3.3 wires it in.
- All new hook files follow the same `{domain}Keys` query-key-factory
  convention so a future subtask (14.3.1, already on the checklist) can
  tune `staleTime` per key without touching call sites.

[New/changed in 9.3.1–9.6.2 batch — audit only, zero files modified:]

- `frontend/src/pages/PropertyForm.tsx` (9.3.1) — already calls
  `createProperty`/`updateProperty`/`deleteProperty` directly and navigates
  away on success; Properties List remounts and refetches fresh on return.
  Verified working. Not switched to the new `useCreateProperty`/
  `useUpdateProperty` mutations from 9.2.1 this batch to avoid touching a
  working file without a page-level regression test in place — worth a
  dedicated "migrate to React Query hooks" pass later purely for cache
  consistency (see Known Issues), not correctness.
- `frontend/src/pages/CreateLease.tsx` (9.3.2) — already calls `createLease`
  directly and navigates to the new lease's detail page on success.
  Verified working, same rationale as above for not touching it this batch.
- `frontend/src/components/modals/RecordPaymentModal.tsx` (9.3.3) — already
  calls `createManualPayment` directly and invokes an `onRecorded()`
  callback so `LeaseDetail.tsx`'s ledger refreshes without a page reload.
  Verified working, no changes.
- `frontend/src/pages/SubmitMaintenanceRequest.tsx` (9.3.4 AND 9.5.2) —
  already calls `createMaintenanceRequest`, then uploads each selected photo
  via the existing `uploadFile("maintenance-photos", file)` helper
  (`frontend/src/lib/uploadFile.ts` — a generic signed-URL upload utility
  that already existed, doing the job the checklist assumed a new
  `uploads.ts` would do) and attaches each via `addMaintenancePhoto`.
  Verified working, no changes. This means 9.5.2 was already done as a
  side effect of 7.36.x — no separate `uploads.ts` client module exists or
  is needed; `uploadFile.ts` already covers it for every allowed bucket.
- `frontend/src/pages/MakePayment.tsx` (9.4.1) — already wires Stripe
  Elements to `createStripePaymentIntent`'s `clientSecret` correctly
  (`loadStripe`, `<Elements>`, `stripe.confirmPayment`). Verified working,
  no changes.
- `frontend/src/pages/LeaseDetail.tsx` and `TenantLeaseView.tsx` (9.5.3) —
  both already call `getLeaseDocument(id)` and open the returned signed URL
  on "Download"/"Download PDF" click. Verified working, no changes.
- `frontend/src/pages/PropertyForm.tsx` (9.5.1) — **UNBLOCKED and delivered**.
  Backend-first path completed in order: (1) `backend/prisma/schema.prisma`
  — added `photoUrl String? @map("photo_url")` to `Property`, migration
  `add_property_photo_url` run; (2) `backend/src/controllers/
  uploadController.ts` — added `"property-photos"` to `ALLOWED_BUCKETS`;
  (3) `backend/src/controllers/propertyController.ts` — extended
  `updatePropertySchema` with `photoUrl: z.string().url().nullable().
  optional()` (`listProperties`/`createProperty` needed no changes — bare
  Prisma `findMany`/`create` already return every scalar column); (4)
  `frontend/src/lib/uploadFile.ts` — added `"property-photos"` to the
  `UploadBucket` union; (5) `frontend/src/lib/api/properties.ts` — added
  `photoUrl: string | null` to `Property` and `photoUrl?: string | null` to
  `CreatePropertyPayload` (`UpdatePropertyPayload` inherits it via
  `Partial<>`); (6) `PropertyForm.tsx` itself — full rewrite adding photo
  state (`existingPhotoUrl`/`photoFile`/`photoPreview`), an upload-after-save
  flow (create/update the property first, then `uploadFile("property-photos",
  file)` and a follow-up `updateProperty(id, { photoUrl })`, matching
  `SubmitMaintenanceRequest.tsx`'s existing "create record, then attach
  media" pattern) and a dropzone/preview/remove UI; (7)
  `frontend/src/pages/PropertiesList.tsx` — card thumbnail now renders
  `property.photoUrl` via `<img>` when present, falling back to the
  `Building2` placeholder icon otherwise. **Still needs a manual step
  outside code**: the `property-photos` Supabase Storage bucket itself has
  not been created yet — see the storage bucket outline in Section 16.
- `frontend/src/pages/LandlordDashboard.tsx` / `TenantDashboard.tsx`
  (9.6.1/9.6.2) — both already call `getLandlordDashboard()` /
  `getTenantDashboard()` (real aggregation endpoints, not mock data) on
  mount. Code-level wiring confirmed correct; the "Done when" for both of
  these subtasks is a *manual* numbers-match-seed-data check, not a code
  change — flagging as ready for that manual QA step rather than marking
  fully `[x]` without a human eyeballing real numbers once.

## 15. SESSION LOG

- **2026-07-29 (later):** Delivered the backend-first unblock for 9.5.1
  (property photo upload) flagged the previous session: additive
  `Property.photoUrl` migration, `"property-photos"` added to both the
  backend `ALLOWED_BUCKETS` whitelist and the frontend `UploadBucket` union,
  `updatePropertySchema` extended, and `PropertyForm.tsx`/`PropertiesList.tsx`
  wired end-to-end (dropzone with preview/remove, upload-after-save flow,
  real thumbnail on the property card). 9.5.1 marked complete pending the
  person's manual test pass. Also compiled a full Supabase Storage bucket
  outline (Section 16) at the person's request, since no bucket has actually
  been created in Supabase yet for any feature — this surfaced two
  pre-existing naming/gap issues that were flagged in earlier sessions but
  never resolved: a `signatures` vs `lease-signatures` mismatch between the
  whitelist and what `signLease` actually uploads to, and a still-missing
  `listing-photos` bucket (`EditListing.tsx` currently stopgaps into
  `maintenance-photos`).
- **2026-07-29:** Continued from an earlier session on a different account
  whose chat export cut off before it could regenerate this file — that
  session's own summary of its work (marking 9.5.1's schema/bucket/whitelist/
  PropertyForm/PropertiesList changes as delivered code, not yet applied to
  a live repo or tested) was taken as authoritative for what's now reflected
  above, since the code itself matched what's already described in this
  file's Section 14.

- **2026-07-27 (Phase 7 complete):** Completed 7.45.1–7.48.1 (10 items),
  finishing Phase 7 entirely. Filled two backend gaps: added a
  unit/property include to `listApplications` and a missing
  `GET /applications/:id`. Built Applications Dashboard (stat cards, filter
  pills, table/cards) and Application Detail (approve/reject, inline
  convert-to-lease form). Built Vendor Directory + a shared
  create/edit `AddVendorModal`, confirmed vendors are LANDLORD-only at the
  backend (route isn't role-restricted beyond the shared layout — flagged).
  Did a code-level dark-mode/consistency QA pass across every Phase 7
  file: no hardcoded-color dark-mode bugs found, but caught a real
  `error` vs `error-red` token drift against the codebase's actual
  convention and gave exact fixes for six earlier files.
- **2026-07-27 (current):** Fixed two real bugs surfaced by TypeScript/lint
  errors from the previous session: (1) `Lease.tenant`/`Lease.unit` didn't
  exist — `listLeases`/`getLease` were returning flat rows with no
  join; added a proper `include` server-side and matched the frontend type,
  rather than just patching the type to paper over missing data; (2)
  `uploadFile.ts`'s `ALLOWED_BUCKETS` runtime array and unused `signedUrl`
  destructure, both real lint findings; (3) `PublicListing.tsx`'s swipe
  tracker used a plain object literal instead of `useRef`, correctly
  flagged by `react-hooks/immutability`. Also clarified `/messages` routing
  — the real `App.tsx` calls each route group as a function
  (`{TenantRoutes()}`), so messaging got its own `messagingRoutes.tsx` in
  that same pattern rather than being merged into an existing file blind.
  Then completed 7.41.3–7.44.3 (10 items): verified Edit Listing's
  responsive tab toggle; built Public Listing Page with a working
  touch-swipe carousel and lead capture; built Listing Leads (table/cards);
  built the Rental Application Form with repeatable references, confirmed
  against the backend's own code comments that "tokenized link" really
  means the unit's UUID reused as a token, not a real token system. Also
  fixed `landlordRoutes.tsx`'s `/settings/notifications`, discovered still
  serving a `Placeholder` from a prior session's unverified route-merge
  instruction, and added the new listing routes to that same file.
- **2026-07-27 (newest):** Completed 7.38.2–7.41.2 (10 items) plus a lint
  fix to `uploadFile.ts` from last session (removed an unused runtime
  const kept only for its type, and a dead destructured variable). Added
  emergency-contact fields to `User` and wired Tenant Account Settings for
  real, including fixing the previous session's disconnected notification
  toggle to read/write the actual shared preference. Built Messages/Inbox
  and Message Thread (V2) against the existing per-lease message endpoints
  — threads are derived client-side (N+1, flagged) since no thread-list
  aggregate endpoint exists. Found and filled two real backend gaps for
  Create/Edit Listing: added an authenticated `GET /listings/:id` and the
  first-ever `POST /listings/:id/photos` endpoint (the `ListingPhoto` model
  had no controller support at all before this), then built the listing
  editor with a live preview panel.
- **2026-07-27 (most recent):** Completed 7.35.1–7.38.1 (10 items): built
  Tenant Maintenance List (real tickets, tenant-scoped server-side); built
  Submit Maintenance Request with a real photo upload pipeline — added a
  shared `uploadFile.ts` helper using the existing signed-upload-URL
  endpoint, with mobile camera capture via `capture="environment"`; built
  Maintenance Detail (Tenant) with status progress bar and a working comment
  thread, sticky input on mobile; built Tenant Account Settings desktop
  layout (profile + emergency-contact UI + notification toggle + logout) —
  wiring is next (7.38.2). Noted a bucket-naming mismatch from the previous
  session (`lease-signatures` vs. the whitelist's `signatures`) for
  follow-up. All tenant routes now point to real pages; the `Placeholder`
  fallback component has been fully retired from `tenantRoutes.tsx`.
- **2026-07-27 (newest):** Completed 7.31.2–7.34.2 (9 items): wired Lease
  Signature's submit to a new `POST /leases/:id/sign` endpoint (added a
  `lease-signatures` Supabase bucket + `LeaseSignature` row creation with
  captured IP), added touch support to the signature canvas; built Tenant
  Payments (balance + history, reused existing `getLeasePayments`, no new
  backend needed); installed `@stripe/react-stripe-js`/`@stripe/stripe-js`
  on the frontend (were missing despite backend Stripe support existing
  since Phase 4) and built Make a Payment end-to-end against the existing
  `POST /leases/:leaseId/payments/stripe-intent` endpoint with a working
  test-mode Stripe Elements checkout; built Payment Success. All new tenant
  routes wired into `tenantRoutes.tsx`.
- **2026-07-27 (latest):** Completed 7.26.3–7.31.1 (13 items — two small
  batches combined this session): confirmed Account Settings' sub-nav was
  already responsive (added `aria-current` only); built Notification
  Settings end-to-end, adding a `notificationPreferences` JSON column +
  `GET`/`PATCH /notifications/preferences` endpoints that didn't exist
  before (flagged deviation — checklist listed frontend-only files for
  7.27.2 but there was no backend to wire to); built the Notifications
  Panel (bell dropdown/full-screen, 60s polling, mark-read/mark-all-read)
  and wired it into `TopNavBar`; built the Tenant Dashboard and Tenant
  Lease View against the pre-existing (but previously unused)
  `GET /dashboard/tenant` endpoint, reusing its `lease` object for the
  Lease View instead of adding a redundant endpoint; started Lease
  Signature (V2) — canvas draws and clears correctly with mouse input,
  backend wiring (7.31.2) and routing are next.
- **2026-07-27 (later):** Completed 7.23.3–7.26.2 (10 items): made Tenant
  Detail's tab bar and payment/maintenance tables mobile-safe; built the
  Team page end-to-end (stat cards, table, invite modal, revoke) against the
  pre-existing `/team` and `/properties/:id/invite-manager` endpoints; built
  Reports (income trend + by-property charts via new `recharts` dependency,
  CSV export, month-range selector) against the pre-existing `/reports`
  aggregate endpoint; added `PATCH /auth/me` and `POST /auth/change-password`
  and built Account Settings' profile + password forms against them. Fixed a
  Recharts `Tooltip` `formatter` TypeScript error (its `value` param is typed
  `ValueType | undefined`, not `number`) by widening the formatter's
  parameter type and coercing with `Number(...)` before calling
  `formatCurrency`.
- **2026-07-27:** Fixed two render-time bugs reported at session start:
  `RecordPaymentModal`'s ref-read-during-render (moved the "reset on open"
  comparison to state) and `LeaseDetail`'s unguarded async effect (added the
  same `cancelled`-flag pattern already used in `LeasesList`). Then completed
  7.20.2–7.23.2 (10 items): wired + made responsive Maintenance Queue; built,
  wired, and made responsive Maintenance Detail (Landlord/PM), including a
  new `GET /maintenance-requests/:id` endpoint and richer `include`s on the
  list/status/assign endpoints so unit/tenant/photo-count data actually
  renders; built, wired, and made responsive Tenant Directory, adding a
  computed `balance` field to `GET /tenants` since the design's balance
  column had no backing data; built and wired Tenant Detail (responsive
  pass, 7.23.3, is next), adding a new `GET /tenants/:id` endpoint for
  profile + lease + payment history + maintenance history.
- **2026-07-27:** Completed 7.17.2–7.20.1 (10 items): finished Lease Detail
  (real data, Terminate/Renew actions, responsive), Record Payment modal
  (build/wire/responsive in one file), Payments Overview (build/wire/
  responsive), and Maintenance Queue's desktop layout (mock data — wiring
  next). Filled two more `GET /units/:id`-category gaps: added
  `GET /leases/:leaseId/payments` and a paginated `GET /payments` list
  endpoint, since only `/payments/summary` and `/payments/export` existed
  before. Deferred a full confirmation-modal treatment for Terminate/Renew
  to 12.4.3 (already on the checklist) in favor of a lightweight inline
  confirm banner, to avoid duplicating that later work.
- **2026-07-27:** Completed 7.14.1–7.17.1 (10 items): Unit Detail (build/wire/
  responsive), Leases List (build/wire/responsive), Create Lease (build/wire/
  responsive), and Lease Detail's desktop layout (mock data — wiring is next).
  Added the missing `GET /units/:id` endpoint (`unitController.getUnit`) and two
  new typed API clients (`leases.ts`, `tenants.ts`). Reused `PropertyDetail.tsx`'s
  tabs + table-to-cards responsive pattern for Unit Detail's history tabs and
  Leases List's table, for visual consistency with 7.10–7.13.
- **2026-07-27:** Completed 7.10.1–7.10.3 (Landlord Dashboard) and
  7.11.1–7.13.4 (Properties List, Property Form create/edit/delete,
  Property Detail with Units/Financials tabs), all wired to real backend
  endpoints with responsive passes. Separately did a visual design pass on
  the auth flow + Landing page (brass "key" motif, dark brand panels) at
  the person's request; the Landing page redesign specifically did not land
  well per their feedback and may need another pass or a rollback — see
  Known Issues. Discovered two more backend gaps while wiring Property
  Detail: no `GET /properties/:id` (worked around via the list endpoint)
  and no row-level payments-list endpoint (worked around with the existing
  summary endpoint + a CSV export link). Next up: Unit Detail (7.14.x) and
  Leases List (7.15.x).
- **2026-07-26 (cont'd):** Completed 7.9.1–7.9.3 (Onboarding Wizard: Add
  Property → Add Unit → Invite Tenant, wired to real `createProperty`/
  `createUnit` calls, responsive step indicator). Discovered mid-build that
  no standalone tenant-invite endpoint exists — documented as a Known Issue
  and routed Step 3 to Create Lease instead of faking success. Also fixed a
  `useToast()` API mismatch from the previous batch (real shape is
  `{ success, error, info }`, not a generic `showToast({...})`) in
  `VerifyEmail.tsx` and `AcceptInvite.tsx`. Next up: Landlord Dashboard
  (7.10.x) and Properties List (7.11.x).
- **2026-07-26:** Completed 7.7.2/7.7.3 (Verify Email wired to a new
  `/auth/verify-email/resend` backend endpoint, status polling, responsive
  pass) and 7.8.1–7.8.3 (Accept Invite screen built, wired to the existing
  `POST /auth/accept-invite`, responsive pass). Next up: Onboarding Wizard
  (7.9.x) and Landlord Dashboard (7.10.x).

- 2026-07-26: Built Log In (redesigned to match Stitch, fixed render-body
  redirect bug), Forgot Password, Reset Password (parses Supabase recovery
  token from URL hash), and Verify Email layout (7.4.1-7.7.1). Added
  forgotPassword/resetPassword to lib/api/auth.ts. Wired all three into
  publicRoutes.tsx. Fixed two build errors surfaced during testing: Zod v4's
  .literal() overload rejecting the old errorMap param in Signup.tsx
  (swapped to message), and an ESLint react-hooks violation in
  ResetPassword.tsx from passing a named function reference into useMemo
  instead of an inline arrow.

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

- 2026-07-26: Delivered 5.1.2–5.4.3 (landlord + tenant route trees, root
  providers, both app shells). First pass was written without checking
  PROJECT_DUMP.txt and had to be corrected: `ProtectedRoute` is a **named**
  export (`import { ProtectedRoute }`, not default) taking `{ children,
allowedRoles? }`; the real routing pattern is plain functions returning
  `<Route>` Fragments invoked inline (`{PublicRoutes()}`) inside one
  `<Routes>` in App.tsx — not `useRoutes`/`RouteObject` arrays as first
  drafted; `useAuth().user` field is `fullName`, not `full_name`; `cn()`
  already existed at `lib/utils.ts` (didn't need recreating); real Tailwind
  muted-text token is `text-surface-on-surface-variant`, not `text-secondary`
  (`--color-secondary` is the blue link/accent color, `#2c6197`); real sidebar
  nav items/order/active-state styling were pulled from the actual Stitch
  `keystead_landlord_dashboard_2` HTML export rather than invented. After
  correction, hit a live "Cannot find module" chain because `LandlordLayout`/
  `TenantLayout` were specified before their child components (`SideNavBar`/
  `TopNavBar`/`TenantBottomTabBar`/`TenantTopNav`) had actually been created
  on disk — resolved by re-delivering in strict dependency order (leaf
  components → layouts → routes) and re-running `pnpm install` +
  `pnpm add @tanstack/react-query`. That install itself failed once with a
  registry timeout (`ECONNRESET`/`error (23)` chain, `TimeoutError`) — a pure
  network issue, resolved by retrying (pnpm resumes from its store cache).

- 2026-07-26: Delivered 5.5.1–5.5.5 (Button, Textarea/FormField, Modal, Toast
  system, Badge/Card/Table). `Button.tsx` went through two rounds of live TS
  fixes: first attempt tried to derive `ButtonProps` from
  `VariantProps<typeof baseVariants>` re-exported from the shadcn primitive,
  which doesn't exist as a named export (`buttonVariants`) on this project's
  actual `button.tsx` and caused a circular self-referencing type error;
  second attempt derived props via `Omit<ComponentProps<typeof BaseButton>,
"variant">`, which compiled but silently dropped `className` because Base
  UI's `ButtonPrimitive.Props` type doesn't extract cleanly through
  `React.ComponentProps`. Final working version declares `ButtonProps`
  directly against `ButtonHTMLAttributes<HTMLButtonElement>` instead of

- 2026-07-26: Delivered 5.6.1–6.2.1 (ThemeToggle + wiring into both top navs,
  404/500 pages matching Stitch exports, global ToastProvider, Skeleton
  components, React Query client verification, native-fetch apiClient, motion
  variants, AnimatedModal). `queryClient.ts` (5.10.1) was found already
  existing and already meeting spec (same "created ahead of schedule" pattern
  previously seen with App.tsx/main.tsx) — verified rather than rewritten.
  `apiClient.ts` (5.10.2) uses native `fetch`, not axios, since axios isn't in
  `frontend/package.json` and no subtask calls for installing it.
  `AnimatedModal.tsx` (6.2.1) assumes `DialogContent` supports `asChild` to
  let a `motion.div` own the animated element directly — not fully verified
  against the live `dialog.tsx` API line-by-line; flagged as a testing risk
  in Known Issues below. `ServerError.tsx` (5.7.2) swaps the Stitch export's
  hosted illustration image for an inline emoji placeholder since that URL
  isn't a real project asset.
  deriving from the primitive at all — see Section 14 for the working code.

## 16. KNOWN ISSUES AND OPEN QUESTIONS

- **`/vendors` isn't route-level blocked for Property Managers**: the
  backend correctly 403s any non-LANDLORD request, but `VendorDirectory.tsx`
  is reachable in the UI by a PM (it only inherits the shared
  `allowedRoles={["landlord","property_manager"]}` from `LandlordLayout`'s
  route group). A PM would see the page shell before every request fails.
  Fix needs either an in-page `useAuth().user.role` check or restructuring
  the route tree to allow per-route role overrides.
- **Six earlier-session files use the wrong error token**:
  `TenantMaintenanceList.tsx`, `TenantDashboard.tsx`, `TenantPayments.tsx`,
  `NotificationsPanel.tsx`, `MessagesInbox.tsx`, `TenantAccountSettings.tsx`
  use `error`/`bg-error` where the codebase's dominant convention is the
  distinct custom `error-red` token. Exact find/replace fixes were given in
  the 7.48.1 QA pass — apply them; not yet done as of this context update.
- **"Convert to Application" on Listing Leads still has no real
  destination** (unchanged from last update) — now that Applications
  Dashboard/Detail exist, a real implementation is more feasible: generate
  an application link for the lead's unit and open it, or pre-fill a new
  `RentalApplication` directly server-side. Worth scoping properly rather
  than leaving as a dead button.
- **No "list threads" aggregate endpoint for Messages/Inbox**:
  `MessagesInbox.tsx` calls `listLeases()` then `listMessages()` per lease
  to derive a last-message preview + unread count. Cheap for a tenant (one
  lease), but genuine N+1 for a landlord/PM with many leases. A real fix is
  a backend endpoint that returns leases with their last message + unread
  count in one query.
- **"Convert to Application" on Listing Leads has no real destination**:
  `ListingLeads.tsx`'s button navigates to `/applications/new?leadEmail=`,
  which doesn't exist as a route or page, and there's no backend endpoint
  that pre-fills an application from a lead (applications are only ever
  created via the public `/apply/:token` self-serve flow). It's a gesture
  toward that workflow, not a working feature — needs real scoping if
  wanted.
- **Rental application "tokens" are just unit UUIDs**: confirmed directly
  in `applicationController.ts`'s own comments — no dedicated token table
  exists, so `/apply/:unitId` links aren't single-use or expiring. Anyone
  who gets the link (e.g. it leaks in a screenshot) can keep submitting
  applications against that unit indefinitely. Real fix needs a proper
  `ApplicationLink` table with expiry/single-use semantics.
- **Listing photos upload to the wrong bucket**: `EditListing.tsx` reuses
  `maintenance-photos` as a stopgap (marked with a `TODO`) since no
  dedicated `listing-photos` bucket exists. Add one and extend
  `uploadFile.ts`'s `UploadBucket` type before shipping listings for real.
- **Storage bucket naming mismatch**: last session's `signLease` uploads to
  a `lease-signatures` bucket, but `uploadController.ts`'s `ALLOWED_BUCKETS`
  whitelist (used for client-requested signed upload URLs) already expects
  a bucket named `signatures`. `signLease` uploads server-side via
  `uploadBuffer` and bypasses that whitelist, so nothing is broken
  functionally, but the two names should be reconciled — either rename the
  bucket to `signatures` for consistency, or add `lease-signatures` to the
  whitelist explicitly if client-side signature upload is ever needed.
- **`maintenance-photos` bucket visibility is assumed public**:
  `uploadFile.ts` uses `getPublicUrl`, which only returns a working URL if
  the bucket is public. If it's actually private, photo thumbnails in
  `SubmitMaintenanceRequest.tsx`/`MaintenanceDetailTenant.tsx` will 403.
  Confirm the bucket's visibility in Supabase, or swap to a backend-issued
  signed download URL if it must stay private.
- **Mobile sticky comment input offset (`bottom-16`) is inferred, not
  verified**: `MaintenanceDetailTenant.tsx` assumes `TenantBottomTabBar`'s
  height from `TenantLayout`'s `pb-20` on `<main>`. Hasn't been checked
  against the actual component. Verify visually at 375px; adjust the
  offset if there's a gap or overlap.
- **Tenant Account Settings has two backend gaps to resolve in 7.38.2**:
  (1) no "emergency contact" fields exist on `User` — needs either two new
  columns or a small JSON blob, same pattern as `notificationPreferences`;
  (2) the "Email notifications" toggle is currently local state only, not
  wired to the real `notificationPreferences.masterEmail` value from
  7.27.x — should read/write that same field rather than introducing a
  second, conflicting toggle.
- **No per-payment receipt endpoint**: `TenantPayments.tsx` shows a status
  badge instead of a "View Receipt" link per row, because only a bulk CSV
  export (`/payments/export`) exists, not `GET /payments/:id/receipt`. Add
  a real endpoint if a downloadable per-payment receipt is needed.
- **Card vs. ACH tabs on Make a Payment are cosmetic only**: both route to
  the same Stripe `PaymentElement` instance, which already supports both
  methods internally. If distinct method-specific UI/copy is wanted, that's
  a real scoping decision, not a bug to silently fix.
- **`lease-signatures` Supabase bucket must be created manually**: it's
  referenced by `leaseController.signLease` but wasn't provisioned in any
  earlier subtask (unlike `lease-documents`, set up in Phase 0/4). Create
  it as a **private** bucket before testing 7.31.2.
- **Tenant Dashboard's "Recent activity" card has no real backing data**:
  derived client-side from `balance`/`lease` fields as a stopgap (marked
  with a `TODO` in the file). A real fix needs an activity-log data source
  — e.g. a lightweight `GET /dashboard/tenant/activity` reading from
  `Payment`/`MaintenanceRequest`/`Notification` — nothing like that exists
  today.
- **No landlord-contact info reaches the tenant**: `TenantLeaseView.tsx`'s
  "Questions about your lease?" card shows a generic prompt instead of a
  real name/email/phone, because neither `getTenantDashboard()` nor
  `getLeaseDocument()` return landlord contact data. Fix is a one-line
  Prisma `include` on the lease's unit→property→landlord chain in
  `dashboardController.getTenantDashboard`.
- **`notificationPreferences` was added outside this subtask's stated file
  list**: 7.27.2 listed only `NotificationSettings.tsx`, but no backend
  field or endpoint existed to wire it to. Added the minimal real thing
  (JSON column + merge-patch endpoint) rather than a fake local-only
  toggle — flagging so a future session doesn't assume this was scoped
  elsewhere.
- **Lease Signature (7.31.1) isn't routed yet**: no `/leases/:id/sign`
  route exists in either `landlordRoutes.tsx` or `tenantRoutes.tsx`. Add
  it when 7.31.2 wires the real submit call — it needs to know which
  layout (landlord co-signing vs. tenant signing) it's nested under.
- **Maintenance Queue (7.20.1) currently renders mock data only**: real
  wiring to `GET /maintenance-requests?propertyId=&unitId=&status=` is
  7.20.2, next up — the stats row (Open Cases/In Progress/Avg Resolution/
  Tenant Satisfaction) is entirely hardcoded and has no backing endpoint yet
  at all; a real aggregation may need a small new endpoint when reached.
- **Terminate/Renew confirmation is a lightweight inline banner, not a full
  modal**: satisfies 7.17.3's literal requirement ("both actions work
  against real API") but the checklist's 12.4.3 ("Add confirmation modal to
  Terminate Lease") is real follow-up work, not yet done — don't treat
  7.17.3 as having already covered it.
- **Lease progress percentage is now computed client-side** from
  `startDate`/`endDate` (replacing 7.17.1's hardcoded mock 58%) — correct for
  ACTIVE leases; not shown for EXPIRED/TERMINATED ones (progress bar is
  simply hidden for those, matching the design's intent of only showing
  progress on a currently-running lease).
- **Maintenance History tab on Unit Detail is a placeholder**: no maintenance
  data source is wired in yet; real content lands with the Maintenance Queue
  screens later in Phase 7 (7.20.x–7.21.x).
- **`Payment.method` placeholder gap may affect Record Payment validation**:
  manual payments (7.18.1/7.18.2) do let the user pick a real method, so this
  shouldn't block that modal, but flagging in case the schema gap (see existing
  `Payment.method` entry below) changes how that field should be validated.
- **Landing page redesign didn't land well**: the person's direct feedback
  was "this is even worse" after the brass/keyring visual pass. Unlike the
  auth-flow screens (no negative feedback given), the Landing page likely
  needs either a different direction entirely or a rollback toward the
  original simpler template — worth a fresh design conversation rather than
  iterating blindly on the current direction.
- **No `GET /properties/:id` endpoint**: `PropertyForm.tsx` (edit mode) and
  `PropertyDetail.tsx` both work around this by calling `listProperties()`
  and finding the match client-side. Fine while a landlord's portfolio is
  small, but wasteful at scale — a real single-property GET endpoint would
  fix this cleanly.
- **No row-level payments-list endpoint**: only `GET /payments/summary`
  (aggregate numbers) and `GET /payments/export` (CSV download) exist.
  `PropertyDetail.tsx`'s Financials tab shows the real summary numbers and
  links to the CSV rather than fabricating a payments table. A real fix
  needs a paginated `GET /payments?propertyId=` returning individual rows.
- **No property-scoped open-maintenance-ticket count**: `PropertyDetail.tsx`
  hardcodes the "Open Tickets" stat to 0 rather than a real number, since
  `getLandlordDashboard` only returns a portfolio-wide count, not one
  scoped to a single property. Needs either a new endpoint or a query param
  on the existing maintenance list endpoint.
- **No invite-context lookup endpoint exists**: the Stitch design for Accept
  Invite shows a context card naming the specific property/unit/inviter, but
  there is no backend route to fetch that (only `POST /auth/accept-invite`,
  which takes email+password and doesn't return invite metadata). Built
  7.8.1–7.8.3 with generic "You've been invited to join Keystead" copy
  instead of fabricating an endpoint. A real fix would add a
  `GET /auth/invite-context?email=` (or token-based) lookup returning
  property name, unit number, and inviter name for the card — worth doing
  before this screen goes to a real design QA pass.
- **No standalone "invite tenant" endpoint exists**: `generateTenantInvite`
  (creates/reuses a Supabase Auth + Prisma user for a tenant email) is only
  ever called internally from `createLease` — there's no route that just
  invites a tenant without also creating a full lease with rent/dates/etc.
  The Onboarding Wizard's Step 3 (7.9.1–7.9.3) and its underlying design
  both assume a lightweight tenant invite is possible on its own. Worked
  around by having Step 3 hand off to `/leases/new` with the tenant's
  name/email pre-filled via query params rather than fabricating an
  endpoint or faking a success state. A real fix would either expose
  `generateTenantInvite` via its own route (accepting just email+fullName,
  no lease yet) or accept that "invite tenant" always implies "create a
  lease" and update the onboarding design/copy to match.

- **No invite-context lookup endpoint exists**: the Stitch design for Accept
  Invite shows a context card naming the specific property/unit/inviter, but
  there is no backend route to fetch that (only `POST /auth/accept-invite`,
  which takes email+password and doesn't return invite metadata). Built
  7.8.1–7.8.3 with generic "You've been invited to join Keystead" copy
  instead of fabricating an endpoint. A real fix would add a
  `GET /auth/invite-context?email=` (or token-based) lookup returning
  property name, unit number, and inviter name for the card — worth doing
  before this screen goes to a real design QA pass.
- **`resendVerification` has no server-side rate-limit tracking of its own**:
  it relies entirely on Supabase's own 429 from `auth.resend`, so behavior
  under rapid double-clicks depends on Supabase's internal limiter timing,
  not anything Keystead controls. Fine for now given known email-sending
  unreliability already flagged below; revisit if abuse becomes a concern.

- Zod v4's .literal() signature differs from v3: z.literal(true, { errorMap: () => ({ message }) }) throws a type error on this project's installed Zod version -- the correct v4 form is z.literal(true, { message: "..." }) (or { error: "..." }). Fixed in Signup.tsx (7.3.1) this session; worth grepping for any other errorMap usage if more Zod schemas are added later.
- useMemo/useCallback's first argument must be an inline function expression, not a named function reference, per this project's ESLint react-hooks config -- useMemo(fn, []) fails, useMemo(() => fn(), []) passes. Fixed in ResetPassword.tsx (7.6.1) this session; keep this in mind for any future useMemo/useCallback calls wrapping a standalone helper function.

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
- **`code path/to/file` does NOT create the file on disk** unless content is pasted and saved — caused multiple "Cannot find module" detours this session. Verify with `dir`/`type` when in doubt; prefer direct file-write methods over edit-and-manually-save for reliability. **Reinforced again this session:** delivering a layout file before its imported child components exist on disk produces the same class of error — always create leaf components before the files that import them (components → layouts → routes, not the reverse).
- **Access tokens expire in ~1 hour:** always mint a fresh token immediately before manual testing — stale tokens produce misleading empty-result/401 behavior.
- **ESLint `no-namespace` on Express type augmentation:** `declare global { namespace Express {...} }` is the correct, necessary pattern for extending `Request` — not a code smell. `eslint-disable-next-line` doesn't reliably suppress the rule here; use block-form `/* eslint-disable */` / `/* eslint-enable */` instead.
- **React Context + Fast Refresh:** a file that exports both a React context object and a provider component (or any non-component) breaks Fast Refresh. Split into a plain context file (e.g. `auth-context.ts`) and a component-only file (e.g. `AuthContext.tsx`) — same pattern used for `theme-context.ts`/`ThemeContext.tsx` and now also `toast-context.ts`/`ToastContext.tsx`.
- **Instruction-to-file-save gaps recurred multiple times this project** (`lib/supabase.ts`, `routes/auth.ts`, `controllers/authController.ts` earlier; layout/route files this session). When a controller or component file has accumulated several incremental additions across subtasks, doing a full-file review/rewrite periodically catches drift that diff-by-diff instructions can miss.
- **1.9.2 verification gap:** resolved, 2.10.1 is the real connectivity proof.
- **Project dump upload:** an earlier "project dump" file arrived empty on Claude's end — re-upload if it had data not otherwise captured in this session log. (Resolved 2026-07-26: a full, populated `PROJECT_DUMP.txt` was successfully uploaded and used to verify exact Prisma field names/enum casing for 4.1–4.5 work, and again this session to verify frontend file contents/tokens before 5.1.2–5.5.5.)
- **First `git push` of the session had no upstream branch set** — `git push --set-upstream origin main` required once; plain `git push` works thereafter. Worth checking early in any brand-new clone/session.
- **`Payment.method` is non-nullable but rent charges and late fees are auto-generated before any payment method is known** (4.5.1, 4.6.1) — currently worked around with `method: "OTHER"` as a placeholder, overwritten once a real payment is recorded. Consider making `method` nullable in a future migration for a cleaner model; not yet decided.
- **`leaseService.ts`'s pure validation functions are not yet wired into `createLease`/`updateLease`/`renewLease`** — those controllers still do their own inline checks (which are correct and tested), but now duplicate logic that also lives in `leaseService.ts`. Consolidating is a candidate for the Phase 14 performance/cleanup pass, or sooner if it starts causing drift.
- **`applyLateFees`'s idempotency relies on a `notes` string marker**, not a real foreign key, because `Payment` has no `relatedPaymentId`/`sourcePaymentId` column linking a `LATE_FEE` row back to the `RENT` row it was charged against. Works correctly today but is fragile if `notes` is ever edited or repurposed — same category of schema gap as `Payment.method`, flagged rather than silently patched around further.
- **`Login.tsx`'s post-login redirect runs in the render body, not a `useEffect`** — works, but is a known rough edge flagged for cleanup during the real Phase 7 design pass on that screen.
- **Stripe webhook route ordering is load-bearing:** `/webhooks` must be mounted with `express.raw()` **before** the global `app.use(express.json())` call in `index.ts`, or `stripe.webhooks.constructEvent`'s signature check will fail against an already-parsed (and re-serialized) body. Don't reorder `index.ts` without preserving this.
- **`GET /maintenance-requests/:id` (single-ticket detail endpoint) was not built during 4.9.1–4.9.3`** — the checklist's Section 7 API list included it, but the granular subtask list (4.9.1–4.9.3) never explicitly called it out. Flagged as a gap; add as a follow-up subtask before Phase 7 needs it for the maintenance detail screen.
- **Stripe test-mode only so far:** `STRIPE_SECRET_KEY`/`STRIPE_WEBHOOK_SECRET` in `backend/.env` are Stripe test keys; switching to live keys is explicitly Phase 16 (16.7.1), not before.
- **Rental application "tokenized" link is not a real token**: the unit's own UUID is reused as the public apply-link identifier, because no dedicated token table/column exists in the schema. This means the "link" is exactly as guessable/permanent as the unit id itself — no expiry, no single-use, no revocation. If real link security is needed, a proper `rental_application_link` table with its own token, expiry, and revoked-at columns is a real follow-up, not a copy-paste fix.
- **ApplicationStatus has no CONVERTED value**: converting an approved application to a lease leaves the RentalApplication row's status as APPROVED — no way to distinguish "approved and converted" from "approved, not yet converted" without checking for a Lease separately. Consider adding a CONVERTED enum value and a convertedAt column in a future migration.
- **Listing/application creation routes deviate from Section 7's literal paths**: POST /listings (body: unitId) instead of POST /units/:unitId/listing; POST /applications/generate-link (body: unitId) instead of POST /units/:unitId/application-link. Both because units.ts's current file content has never been supplied to Claude this project, so adding routes to it directly would risk silently overwriting real logic. Reconcile once units.ts is available.
- **Public lead-capture and application-submission endpoints have no rate limiting**: POST /public/listings/:id/leads and POST /public/apply/:token are both unauthenticated and currently ungated. Worth adding a lightweight limiter if either becomes a spam vector.
- **leaseDocumentUrl stores a Storage path, not a fetchable URL**: the lease-documents bucket is private, so the field's contents aren't directly usable without going through getLeaseDocument/createSignedDownloadUrl. Field name kept as-is from the schema rather than renamed, but flagged since "Url" in the name is technically inaccurate.
- **`ButtonProps` should NOT be derived from the shadcn `button.tsx` primitive's inferred prop types** — two separate failure modes hit this session: (1) `buttonVariants`/`VariantProps` re-export assumptions that don't match this project's actual `button.tsx`, causing a circular self-referencing type error; (2) `Omit<ComponentProps<typeof BaseButton>, "variant">` compiles but silently drops `className` because Base UI's `ButtonPrimitive.Props` doesn't extract cleanly through `React.ComponentProps`. Fix: declare Keystead's own wrapper prop interfaces directly against standard HTML attribute types (`ButtonHTMLAttributes<HTMLButtonElement>`, etc.) rather than deriving from any Base UI primitive's inferred type. Apply this same caution to any future wrapper over `input.tsx`/`select.tsx`/`dialog.tsx`.
- **Real Tailwind token names differ from what's easy to guess**: `text-secondary` is the blue link/accent color (`--color-secondary: #2c6197`), NOT muted/body-secondary text — use `text-surface-on-surface-variant` for that. Always grep `index.css`'s `@theme` block in `PROJECT_DUMP.txt` before assuming a token name.
- **App.tsx/main.tsx existed in PROJECT_DUMP.txt all along**: an earlier session log entry described the router wiring as "added ahead of schedule" as if freshly created — in fact the full, real file content was present in PROJECT_DUMP.txt from very early in this project. Worth double-checking PROJECT_DUMP.txt directly (grep for `FILE: <path>` markers) before assuming any file is "not available" in future sessions.
- **`queryClient.ts` also existed ahead of schedule** (same category as App.tsx/main.tsx above) — found fully correct in PROJECT_DUMP.txt when 5.10.1 was reached; verified, not rewritten.
- **`AnimatedModal.tsx` (6.2.1) `asChild` assumption unverified**: built assuming the project's `DialogContent` (Base UI-based `dialog.tsx`) forwards `asChild` so a `motion.div` can be the animated root. This was not confirmed line-by-line against the live `dialog.tsx` export in PROJECT*DUMP.txt. If it errors on test, fall back to animating an inner `motion.div` \_inside* `DialogContent` rather than via `asChild`.
- **`ServerError.tsx` illustration is a placeholder**: Stitch's `keystead_500_server_error_2` export references a hosted Google-image URL for its gear+cloud illustration, which isn't a committed project asset. Swapped for an inline emoji (⚙️) until a real SVG/illustration asset is produced.
- **`index.css` now has a `float` keyframe** (added for 5.7.1's NotFound illustration) — appended after the `@theme` block; harmless but worth knowing it's there if `index.css` is fully rewritten in a future subtask.
- **`Button.tsx` already includes `active:scale-95`**: per PROJECT_DUMP.txt, the existing Button wrapper (5.5.1) already applies `active:scale-95 transition-transform`. 6.4.1 (next-next subtask) should verify this against Card.tsx's hover-lift requirement rather than assume Button needs new work — likely only Card.tsx needs the hover-lift utility added.
- **The unguarded-async-effect pattern likely exists in other pages too**:
  `LeaseDetail.tsx` had `useEffect(() => { load(); }, [id])` calling an
  unguarded async function — now fixed with a `cancelled` guard — but this
  was the pattern used before `LeasesList.tsx` introduced the safer version,
  so `PropertyDetail.tsx`, `UnitDetail.tsx`, and possibly others from
  Phase 7.10–7.17 may have the same shape and could throw the same warning.
  Worth a dedicated audit/fix-sweep subtask rather than fixing opportunistically.
- **Maintenance Queue's "Avg Resolution Time" and "Tenant Satisfaction" stats
  have no backing data**: shown as `—` rather than fabricated numbers. A real
  fix needs either a new aggregate endpoint (average of `resolvedAt - createdAt`
  for resolved tickets) or a product decision to drop/replace the satisfaction
  metric entirely (no rating mechanism exists anywhere in the schema).
- **Maintenance ticket photos have no upload UI yet**: `addMaintenancePhoto`
  (4.9.3) expects an already-hosted `photoUrl`; Maintenance Detail's photo
  gallery renders real photos if present but there's no way to add one from
  the landlord/PM side yet (tenant-side photo capture during ticket
  submission is also not built). Depends on the Phase 10 file-upload/storage
  integration.
- **Tenant Detail has no "Edit"/"Message tenant" actions yet**: the page is
  read-only (profile, lease, payment/maintenance history). Messaging is a
  deferred V2 feature per Section 1's scope boundaries, so this is expected,
  not a gap — noting so it isn't mistaken for missed scope later.
- **Invite Manager modal drops the "Full Name" field from the Stitch design**:
  `POST /properties/:id/invite-manager` only accepts `email` (it derives a
  placeholder `fullName` from the email locally on the backend). Collecting
  a name in the modal without a place to send it would be misleading UI, so
  it was omitted. Revisit if the endpoint gains a `fullName` param.
- **Invite Manager sends one request per selected property**: no batch-invite
  endpoint exists yet. Fine at current scale (a handful of properties per
  invite) but worth a real batch endpoint if landlords start managing
  dozens of properties per manager.
- **Change-password has no "current password" re-check**: `changePassword`
  calls `supabaseAdmin.auth.admin.updateUserById` directly, same mechanism
  already used by `resetPassword` elsewhere in `authController.ts`. Consistent
  with existing patterns, but flag for security review before production —
  an attacker with a stolen session token could change the password without
  knowing the original.
- **Notification Settings (7.27.x) needs a schema change not yet applied**:
  will require an additive `notificationPreferences Json` field on `User`
  plus a small migration. Intentionally deferred to that subtask rather than
  bundled into this batch, since it wasn't part of the 7.23.3–7.26.2 range.
- **Reports' "Income by Property" chart only shows the latest month in the
  selected range**, not a full per-property trend — matches the Stitch
  design's single-snapshot bar chart, but if a per-property _trend_ view is
  wanted later, `incomeByPropertyMonth` already has everything needed
  client-side, just needs a different chart (e.g. one line per property).
- **Account Settings' phone field always starts blank**: `GET /auth/me`
  doesn't currently return `phone` (see `authController.me`, which returns
  `req.user` as populated by `requireAuth`, not a fresh Prisma read). The
  form still saves correctly via `PATCH /auth/me`, but on reload the phone
  input won't show the previously-saved value until `me`/`requireAuth` is
  updated to include it. Worth a quick follow-up fix alongside 7.26.3.
- **`useProperty(id)` has no independent network fetch**: it derives from
  the cached `useProperties()` list rather than hitting a `GET /properties/:id`
  endpoint, because that endpoint doesn't exist (confirmed via
  `PropertyForm.tsx`'s own code comment). Fine at current scale, but if the
  properties list ever gets paginated, this hook needs a real single-fetch
  endpoint added first.
- **Property photo upload is fully blocked (9.5.1)**: the `Property` model
  has no `photoUrl` column and `"property-photos"` is not in the backend's
  `ALLOWED_BUCKETS` whitelist (`uploadController.ts`) or the frontend's
  `UploadBucket` type (`uploadFile.ts`). Needs a small backend subtask
  first: an additive migration for `Property.photoUrl String?`, a new
  Supabase Storage bucket, and adding `"property-photos"` to both the
  backend whitelist and frontend `UploadBucket` union — only then can
  `PropertyForm.tsx`'s dropzone actually persist/display anything.
- **Several Phase 9 subtasks were already done during Phase 7**:
  `PropertyForm.tsx`, `CreateLease.tsx`, `RecordPaymentModal.tsx`,
  `SubmitMaintenanceRequest.tsx`, `MakePayment.tsx`, `LeaseDetail.tsx`,
  `TenantLeaseView.tsx`, `LandlordDashboard.tsx`, and `TenantDashboard.tsx`
  all call real endpoints already, not stubs/mocks. Future sessions should
  keep opening the real file and checking for existing wiring before
  assuming a Phase 9 subtask needs new code — the checklist was written
  assuming a stricter mock-first Phase 7, but in practice many pages were
  built already-wired.
- **`PropertyForm.tsx`/`CreateLease.tsx` still call API clients directly
  instead of the 9.2.1/9.2.3 React Query hooks**: they work correctly
  (verified), but don't participate in the query cache, so a
  same-session-without-remount Properties/Leases list (e.g. reached via a
  modal rather than full navigation) wouldn't auto-refresh. Low priority
  given both currently navigate away via full route change on success, but
  worth a "migrate to hooks" cleanup pass for consistency with the rest of
  Phase 9's hook-based direction.
- **Reported build error: "Module has no exported member 'refundPayment'"**
  — this means the `refundPayment` addition given in the 9.1.4 code block
  (last session) hasn't landed in the local `frontend/src/lib/api/payments.ts`
  yet. Fix: open that file and confirm this block is present at the end of
  the file (add it if missing), then restart the dev server/TS server so
  the new export is picked up:
  ```ts
  export function refundPayment(id: string, reason?: string) {
    return apiClient.post<{ payment: Payment }>(
      `/payments/${id}/refund`,
      reason ? { reason } : undefined,
    );
  }
  ```
  Same check applies to `assignMaintenanceRequest` in `maintenance.ts` if a
  similar error appears there.
- **9.5.1's blocked status is resolved**: the schema/bucket-whitelist/
  `PropertyForm.tsx`/`PropertiesList.tsx` changes described in Section 14
  are delivered. What's *not* done yet is creating the actual
  `property-photos` bucket in the Supabase dashboard — see the full bucket
  outline immediately below, since **no Storage bucket has been created for
  this project at all yet**, for any feature.

### Supabase Storage buckets — none created yet, full outline

No bucket currently exists in Supabase for this project. The codebase
references five bucket names across earlier sessions, two of which conflict
with each other. Create these six buckets before continuing past 9.5.1/9.7.x,
using exactly these settings:

| Bucket name | Public? | Used by | Suggested file size limit | Suggested allowed MIME types |
|---|---|---|---|---|
| `property-photos` | **Public** | `PropertyForm.tsx` → `uploadFile("property-photos", file)` (9.5.1, this session) | 5 MB | `image/jpeg`, `image/png`, `image/webp` |
| `maintenance-photos` | **Public** | `SubmitMaintenanceRequest.tsx`, Maintenance Detail's photo gallery, and currently also `EditListing.tsx` as a stopgap (see below) | 5 MB | `image/jpeg`, `image/png`, `image/webp` |
| `lease-documents` | **Private** | `storageService.ts`'s `createSignedDownloadUrl`, served through `getLeaseDocument(id)` — lease PDFs are never fetched via a public URL | 10 MB | `application/pdf` |
| `signatures` | **Private** | Whitelisted in `uploadController.ts`'s `ALLOWED_BUCKETS`, but see the naming-mismatch note below before relying on this name | 2 MB | `image/png` (signature captures are typically saved as PNG from a canvas) |
| `lease-signatures` | **Private** | What `signLease` actually uploads to server-side, per the 7.31.2/9.5.3-era known issue — **conflicts with `signatures` above** | 2 MB | `image/png` |
| `listing-photos` | **Public** | Not yet referenced correctly anywhere — `EditListing.tsx` currently uploads into `maintenance-photos` as a stopgap since this bucket and its `UploadBucket` entry don't exist yet | 5 MB | `image/jpeg`, `image/png`, `image/webp` |

**Two things to resolve before/while creating these, not just a bucket-creation
checklist:**

1. **`signatures` vs `lease-signatures`** — pick one. Simplest fix: change
   `signLease`'s upload target (backend, wherever it calls the storage
   helper for the signature image) to use `"signatures"`, matching what's
   already in `uploadController.ts`'s `ALLOWED_BUCKETS`. That way you only
   need to create one bucket (`signatures`) instead of two, and no whitelist
   change is needed. If you'd rather keep `lease-signatures` as the name
   (arguably clearer), add it to `ALLOWED_BUCKETS` and `UploadBucket`
   instead and treat `signatures` as unused/skip creating it.
2. **`listing-photos` doesn't exist as a real bucket or whitelist entry
   yet** — `EditListing.tsx` uploading into `maintenance-photos` works today
   but mixes unrelated content into one bucket. Before shipping listings for
   real: add `"listing-photos"` to `ALLOWED_BUCKETS` (backend) and
   `UploadBucket` (frontend `uploadFile.ts`), point `EditListing.tsx` at it,
   then create the bucket per the table above.

**Steps to create each bucket in the Supabase dashboard** (repeat per row
above, once the naming question in point 1 is settled):

1. Storage → **New bucket**.
2. **Name**: exactly as in the table (bucket names are used verbatim as
   string literals in `ALLOWED_BUCKETS`/`UploadBucket` — a typo here breaks
   uploads silently until someone hits the 403).
3. **Public bucket**: toggle ON only for `property-photos`,
   `maintenance-photos`, and `listing-photos`. Leave OFF (private) for
   `lease-documents`, `signatures`/`lease-signatures`. Private buckets rely
   on `storageService.ts`'s signed-URL helpers already built for
   `lease-documents` — the same pattern should be used for signatures once
   this bucket is created, rather than switching it to public later just to
   make `uploadFile.ts`'s `getPublicUrl()` work (that shortcut is only
   correct for the three genuinely-public buckets).
4. **File size limit**: set per the table above (Supabase's bucket-level
   limit, in addition to any client-side check you may want in
   `uploadFile.ts`).
5. **Allowed MIME types**: set per the table above, to reject unexpected
   file types at the storage layer rather than relying on frontend
   validation alone.
6. After creating each **private** bucket, double check RLS policies on
   `storage.objects` for that bucket — Supabase Storage still enforces RLS
   the same way the rest of this project's tables do (per Section 2's tech
   stack notes on RLS), so a private bucket with no policy will reject even
   legitimate authenticated requests. A reasonable starting policy: allow
   `SELECT`/`INSERT` where `auth.uid()` matches the owner path prefix you
   upload under (e.g. `{leaseId}/...` for lease documents, checked against
   lease ownership), mirroring the RLS approach already used on your
   Postgres tables.

━━━ END OF PROJECT_CONTEXT.md ━━━