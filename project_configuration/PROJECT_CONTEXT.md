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

Last updated: 2026-07-26

Completed subtasks: 0.1.1, 0.1.2, 0.2.1, 0.3.1, 0.4.1, 0.5.1, 0.6.1, 0.7.1, 0.8.1, 0.9.1,
0.10.1, 1.1.1–1.14.1 (all), 2.1.1–2.13.1 (all), 3.1.1, 3.1.2, 3.2.1, 3.3.1, 3.4.1, 3.5.1,
3.6.1, 3.6.2, 3.7.1, 3.7.2, 3.8.1, 3.9.1, 3.10.1, 3.10.2, 3.10.3, 3.11.1, 3.11.2, 3.12.1,
3.13.1, 4.1.1, 4.1.2, 4.1.3, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.4.1, 4.5.1, 4.5.2,
4.6.1, 4.6.2, 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.8.1, 4.9.1, 4.9.2, 4.9.3, 4.10.1, 4.10.2, 4.11.1,
4.11.2, 4.12.1, 4.13.1, 4.14.1, 4.15.1, 4.16.1, 4.16.2, 4.17.1, 4.17.2, 4.18.1, 4.19.1,
4.20.1, 4.20.2, 4.20.3, 4.20.4, 4.20.5, 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.2.1, 5.3.1, 5.3.2,
5.3.3, 5.4.1, 5.4.2, 5.4.3, 5.5.1, 5.5.2, 5.5.3, 5.5.4, 5.5.5, 5.6.1, 5.6.2, 5.7.1, 5.7.2,
5.8.1, 5.9.1, 5.10.1, 5.10.2, 6.1.1, 6.2.1

Current subtask:
ID: 6.3.1
Title: Build PageTransition wrapper
Goal: Wrap route outlet with subtle fade transition on route change — Files:
/frontend/src/components/layout/PageTransition.tsx — Done when: navigating
between two placeholder routes shows smooth fade
Files involved: /frontend/src/components/layout/PageTransition.tsx
Dependency: 6.1.1 (done), 5.1.1 (done)

Next subtask:
ID: 6.4.1
Title: Build micro-interaction utility classes
Goal: Add button press scale (active:scale-95) and card hover lift utility to
Tailwind/Button/Card components
Files involved: /frontend/src/components/ui/Button.tsx,
/frontend/src/components/ui/Card.tsx
Dependency: 5.5.1, 5.5.5

## 14. ACTIVE CODEBASE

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
- **`AnimatedModal.tsx` (6.2.1) `asChild` assumption unverified**: built assuming the project's `DialogContent` (Base UI-based `dialog.tsx`) forwards `asChild` so a `motion.div` can be the animated root. This was not confirmed line-by-line against the live `dialog.tsx` export in PROJECT_DUMP.txt. If it errors on test, fall back to animating an inner `motion.div` _inside_ `DialogContent` rather than via `asChild`.
- **`ServerError.tsx` illustration is a placeholder**: Stitch's `keystead_500_server_error_2` export references a hosted Google-image URL for its gear+cloud illustration, which isn't a committed project asset. Swapped for an inline emoji (⚙️) until a real SVG/illustration asset is produced.
- **`index.css` now has a `float` keyframe** (added for 5.7.1's NotFound illustration) — appended after the `@theme` block; harmless but worth knowing it's there if `index.css` is fully rewritten in a future subtask.
- **`Button.tsx` already includes `active:scale-95`**: per PROJECT_DUMP.txt, the existing Button wrapper (5.5.1) already applies `active:scale-95 transition-transform`. 6.4.1 (next-next subtask) should verify this against Card.tsx's hover-lift requirement rather than assume Button needs new work — likely only Card.tsx needs the hover-lift utility added.

━━━ END OF PROJECT_CONTEXT.md ━━━
