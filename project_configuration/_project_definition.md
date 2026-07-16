# Keystead — Complete Project Definition

*(Project name: **Keystead** — "keeping" + "homestead"; conveys stewardship of a home/property in one word, reads professional and available as a domain.)*

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 1. PROJECT OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Full Description**

Keystead is a web-based property management platform for independent landlords and small property management operations (1–50 units). It centralizes everything a landlord currently juggles across spreadsheets, texts, and paper: properties, units, leases, rent collection, maintenance, tenant applications, vendor contacts, and tenant communication. Tenants get a self-service portal to pay rent, track leases, submit maintenance requests, and message their landlord. Prospective tenants can view public listings and apply. Property managers can be delegated scoped access to specific properties.

**Exact Problem Solved**

Independent landlords manage rental businesses through fragmented tools — spreadsheets for rent tracking, texts for maintenance issues, email for lease documents, in-person cash handoffs — leading to: missed/late rent tracking, lost lease paperwork, no maintenance paper trail, no visibility into portfolio health, no easy way to advertise a vacancy or screen an applicant, and tenants with zero self-service options.

**Unique Value**

Enterprise tools (AppFolio, Yardi) are overbuilt and expensive for small landlords. Keystead delivers the essential 80% — ledger, tenant portal, maintenance tracking, applications, listings, messaging — as a single free-to-operate tool (no paid third-party vendors beyond payment processing), purpose-built for the 1–50 unit landlord.

**Success Criteria for Finished MVP**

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

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 2. PROJECT TYPE AND SCOPE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Confirmed Type:** [FULL STACK] — not SaaS, not native mobile.

**Frontend–Backend Relationship**

- Decoupled SPA: React frontend, REST API backend (JSON over HTTPS).
- Backend is the single source of truth for all business logic — permissions, money calculations, status transitions — never trusted to the client.
- File uploads (lease PDFs, photos, signatures) flow frontend → backend (signed upload) → cloud storage; DB stores only URLs.
- Real-time-ish features (notifications, messaging, maintenance comments) use Supabase Realtime (WebSocket, free tier) with polling as a fallback if the connection drops.
- Public-facing listing pages are server-rendered-lite (a public React route with no auth) to allow basic SEO/sharing.

**Explicit Scope Boundaries (MVP vs. V2 — see full feature list for per-feature detail)**

In MVP: core property/unit/lease/payment/maintenance workflows, auto rent charges, late fees, in-app + email notifications, responsive web.

Deferred to V2 (all free to build, just sequenced after MVP): e-signature capture, tenant applications/screening (self-reported, not FCRA), public listings + lead capture, vendor contact directory, direct messaging, WebSocket real-time layer, i18n (English + Spanish), multi-currency display, accounting-ready export, expense tracking, dark mode.

Explicitly excluded, not just deferred: native mobile apps, SaaS billing/subscriptions, certified legal e-signature (DocuSign-equivalent), real paid credit/background checks, live FX conversion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 3. TECH STACK RECOMMENDATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Frontend: React (Vite) + TypeScript**
Why right: shared component library across landlord/tenant/public views with role-specific rendering; TypeScript catches permission/role bugs at compile time.
Why over alternatives: Next.js SSR benefits mostly wasted behind auth walls, except for the new public listing pages — those are few enough routes to handle with a lightweight prerender/meta-tag approach instead of adopting a whole framework switch.
Gotcha: Vite env vars need `VITE_` prefix or they're invisible client-side.

**CSS: Tailwind CSS** — fast, consistent dashboard styling with design-token discipline via config. Gotcha: content globs must include all `.tsx` files or production build strips needed classes.

**Components: shadcn/ui** — accessible, owned, customizable (tables, dialogs, forms — critical for a data-dense app). Gotcha: components are copied into your repo, not versioned — manual updates needed.

**Animation: Framer Motion (sparing use)** — subtle modal/status/drawer transitions. Gotcha: animate `layout` prop explicitly for height/width changes or it jumps.

**Responsiveness: Tailwind mobile-first utilities** — tenant portal is mobile-first; landlord dashboard adapts. Gotcha: data tables need a card-based mobile fallback, not raw `<table>`.

**AI Features: None.**

**Backend: Node.js + Express + TypeScript** — shared types with frontend via a shared package; Zod for request validation from day one (Express has none built-in).

**Database: PostgreSQL (Supabase)** — fundamentally relational domain (properties → units → leases → tenants → payments → applications). Gotcha: use `ON DELETE RESTRICT` on financial/historical tables so cascading deletes never silently wipe payment history.

**ORM: Prisma** — type-safe queries, versioned migrations. Gotcha: configure connection pooling (PgBouncer/Prisma Accelerate) if deploying serverless, or connections exhaust.

**Auth: Supabase Auth** — email/password + invite flows + Row-Level Security tied directly to Postgres. Gotcha: test RLS policies directly via API calls, not just UI — a tenant must be unable to query another tenant's lease even by guessing an ID.

**Real-Time Layer: Supabase Realtime** — powers live notifications, messaging, and maintenance comment sync (V2) on the free tier via Postgres change subscriptions. Gotcha: Realtime respects RLS, so policies must be correct or subscriptions silently return nothing.

**File Storage: Supabase Storage** — lease PDFs, maintenance photos, signature captures; signed URLs, integrates with RLS. Gotcha: buckets must be private, not public — a public bucket exposes tenant leases via guessable URLs.

**Email: Resend** — transactional email (invites, receipts, reminders, application/listing lead notifications). Gotcha: verify a custom sending domain early or emails land in spam / show "via resend.dev."

**Payments: Stripe (Payment Intents)** — card + ACH rent payments; ACH matters since many US tenants avoid card fees. Gotcha: test vs. live keys and webhook secrets are entirely separate — a common bug is deploying with test keys still active.

**E-Signature (Self-Built, Free):** HTML5 `<canvas>` signature pad library (e.g., `signature_pad`, open-source) capturing a drawn signature + timestamp + IP, stamped onto the lease PDF server-side. Not a certified legal e-signature — explicitly disclosed in-app.

**PDF Generation: `pdf-lib` or Puppeteer (server-side)** — fills lease templates and stamps signatures/receipts. Gotcha: Puppeteer's Chromium binary is heavy for serverless deploys — prefer `pdf-lib` for template-filling if deploying to constrained environments like Railway's smaller instances.

**i18n (V2): `react-i18next`** — free, standard React translation library; ship English + Spanish JSON translation files (self-translated, no paid service).

**Deployment: Frontend on Vercel, Backend on Railway** — zero-config static/edge hosting; simple Node+Postgres hosting without server management. Gotcha: CORS must explicitly allow the deployed frontend's exact domain.

### Summary Table

| Layer | Technology | Why Chosen | Free Tier / Cost |
|---|---|---|---|
| Frontend | React + Vite + TS | Fast iteration, type safety across roles | Free |
| CSS | Tailwind CSS | Rapid, consistent styling | Free |
| Components | shadcn/ui | Accessible, owned components | Free |
| Animation | Framer Motion | Smooth transitions | Free |
| Backend | Node.js + Express + TS | Shared types, JSON API fit | Free |
| ORM | Prisma | Type-safe queries, migrations | Free |
| Database | PostgreSQL (Supabase) | Relational integrity | Free tier (500MB–1GB) |
| Auth | Supabase Auth | Invite flows + RLS | Free tier (50k MAU) |
| Real-Time | Supabase Realtime | Live notifications/messaging | Included in Supabase free tier |
| File Storage | Supabase Storage | Signed URLs, RLS-integrated | Free tier (1GB) |
| Email | Resend | Transactional email | Free tier (3k emails/mo) |
| Payments | Stripe | Card + ACH rent payments | Free (2.9%+30¢/txn) |
| E-Signature | signature_pad (OSS) + pdf-lib | Free, self-built acknowledgment signing | Free |
| i18n | react-i18next | Standard, free translation library | Free |
| Deployment (FE) | Vercel | Zero-config hosting | Free tier |
| Deployment (BE) | Railway | Simple Node+Postgres hosting | Free credit, ~$5–10/mo after |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 4. ALL USER TYPES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### 4.1 Landlord (Owner)
**Access:** Email/password signup → verification → onboarding wizard.

**Can do:** Everything in Section 2 landlord-scoped — manage properties/units/leases, invite PMs/tenants, record/track payments, configure late fees, manage maintenance queue, publish listings, review applications, manage vendor contacts, message tenants, view dashboards/reports, export data, manage account/notification settings.

**Cannot do:** Access another landlord's data (enforced via RLS); impersonate a tenant's payment method.

### 4.2 Property Manager (Delegated Staff)
**Access:** Invited by landlord via email; accepts invite, sets password.

**Can do:** Manage only assigned properties — units, leases, payments, maintenance, applications, messaging, vendor linking — scoped to those properties only.

**Cannot do:** Add/remove other PMs, delete a property, access unassigned properties, change landlord billing/account settings.

### 4.3 Tenant
**Access:** Invited via email tied to a specific unit → sets password on first login.

**Can do:** View own lease, sign lease (acknowledgment signature), pay rent (Stripe), view payment history/balance, submit/track maintenance requests, message landlord/PM, update own contact info, download lease/receipts.

**Cannot do:** View other tenants' data, edit lease terms, access landlord dashboards, delete/reassign maintenance requests.

### 4.4 Prospective Tenant (Public, Unauthenticated)
**Access:** No account required — accesses via public listing link or a tokenized application link sent by landlord.

**Can do:** View a published unit listing, submit a lead/contact form, submit a rental application via a tokenized link.

**Cannot do:** Access any authenticated area, view other applicants' data, view non-published listings.

### 4.5 Platform Admin (Internal — future, not built in MVP)
Schema designed to allow this role later for support/debugging; no UI in MVP.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 5. DATABASE SCHEMA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### `users`
id (UUID, PK) · email (UNIQUE, NOT NULL) · password_hash · full_name (NOT NULL) · phone · role (ENUM: landlord, property_manager, tenant) · preferred_language (VARCHAR(5), default 'en') · email_verified (BOOLEAN, default false) · created_at · updated_at

### `properties`
id (PK) · landlord_id (FK → users) · name (NOT NULL) · address_line1/2 · city · state · zip_code · currency (VARCHAR(3), default 'USD') · is_archived (BOOLEAN, default false) · created_at

Index: `landlord_id`

### `property_managers`
id (PK) · user_id (FK → users) · property_id (FK → properties) · invited_by (FK → users) · status (ENUM: pending, active, revoked) · created_at
Unique: (`user_id`, `property_id`)

### `units`
id (PK) · property_id (FK → properties) · unit_number · bedrooms · bathrooms (DECIMAL) · square_feet · base_rent (DECIMAL) · status (ENUM: vacant, occupied, maintenance) · created_at
Index: `property_id` · Unique: (`property_id`, `unit_number`)

### `unit_listings` *(V2)*
id (PK) · unit_id (FK → units, UNIQUE) · description (TEXT) · is_published (BOOLEAN, default false) · published_at · created_at

### `listing_photos` *(V2)*
id (PK) · unit_listing_id (FK → unit_listings) · photo_url · sort_order

### `listing_leads` *(V2)*
id (PK) · unit_listing_id (FK → unit_listings) · name · email · phone · message · created_at
Index: `unit_listing_id`

### `rental_applications` *(V2)*
id (PK) · unit_id (FK → units) · applicant_name · applicant_email · applicant_phone · employment_info (TEXT) · income (DECIMAL) · prior_address (TEXT) · references (JSONB) · status (ENUM: pending, approved, rejected) · reviewed_by (FK → users, nullable) · created_at

### `leases`
id (PK) · unit_id (FK → units) · tenant_id (FK → users) · start_date · end_date · rent_amount (DECIMAL, CHECK >0) · deposit_amount (DECIMAL) · rent_due_day (INT, CHECK 1–28) · late_fee_type (ENUM: none, flat, percent) · late_fee_amount (DECIMAL, nullable) · grace_period_days (INT, default 0) · status (ENUM: active, expired, terminated) · lease_document_url · created_at

Index: `unit_id`, `tenant_id` · Partial unique index: one `active` lease per `unit_id`

### `lease_signatures` *(V2)*
id (PK) · lease_id (FK → leases) · signer_id (FK → users) · signature_image_url · ip_address (VARCHAR(45)) · signed_at (TIMESTAMP)
Index: `lease_id`

### `payments`
id (PK) · lease_id (FK → leases) · amount (DECIMAL) · payment_type (ENUM: rent, late_fee, deposit, other) · payment_method (ENUM: stripe_card, stripe_ach, cash, check, other) · status (ENUM: pending, completed, failed, refunded) · due_date (DATE) · paid_date (TIMESTAMP, nullable) · stripe_payment_intent_id (nullable) · recorded_by (FK → users, nullable) · notes (TEXT) · created_at

Index: `lease_id`, `status`, `due_date`

### `expenses` *(V2)*
id (PK) · property_id (FK → properties) · category (VARCHAR) · amount (DECIMAL) · description · expense_date (DATE) · recorded_by (FK → users) · created_at

### `maintenance_requests`
id (PK) · unit_id (FK → units) · tenant_id (FK → users) · title · description (TEXT) · priority (ENUM: low, medium, high, urgent) · status (ENUM: open, in_progress, resolved, closed) · assigned_to (FK → users, nullable) · vendor_id (FK → vendors, nullable) · estimated_resolution_date (DATE, nullable) · created_at · resolved_at

Index: `unit_id`, `status`

### `maintenance_photos`
id (PK) · maintenance_request_id (FK) · photo_url · uploaded_at

### `maintenance_comments`
id (PK) · maintenance_request_id (FK) · author_id (FK → users) · comment (TEXT) · created_at

### `vendors` *(V2)*
id (PK) · landlord_id (FK → users) · name · trade (VARCHAR) · phone · notes (TEXT) · created_at

### `messages` *(V2)*
id (PK) · lease_id (FK → leases) · sender_id (FK → users) · body (TEXT) · read_at (TIMESTAMP, nullable) · created_at
Index: `lease_id`

### `notifications`
id (PK) · user_id (FK → users) · type (VARCHAR) · payload (JSONB) · read_at (nullable) · created_at
Index: `user_id`, `read_at`

### Text Entity Diagram

```
users (landlord/PM/tenant)
  │
  ├──< properties ──< unit_listings ──< listing_photos
  │        │                │
  │        │                └──< listing_leads
  │        │
  │        ├──< property_managers >── users (PM)
  │        ├──< expenses
  │        ├──< vendors
  │        │
  │        └──< units ──< rental_applications
  │                 │
  │                 ├──< leases >── users (tenant)
  │                 │       ├──< payments
  │                 │       ├──< lease_signatures >── users
  │                 │       └──< messages >── users
  │                 │
  │                 └──< maintenance_requests >── users (tenant), vendors
  │                           ├──< maintenance_photos
  │                           └──< maintenance_comments >── users
  │
  └──< notifications
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 6. API AND BACKEND ROUTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All routes require `Authorization: Bearer <token>` unless marked Public.

### Auth
POST `/auth/signup` (Public) · POST `/auth/login` (Public) · POST `/auth/logout` · POST `/auth/accept-invite` (Public) · POST `/auth/forgot-password` (Public) · POST `/auth/reset-password` (Public) · GET `/auth/me`

### Properties
GET `/properties` · POST `/properties` (Landlord) · GET `/properties/:id` · PATCH `/properties/:id` (Landlord) · DELETE `/properties/:id` (Landlord) · POST `/properties/:id/invite-manager` (Landlord) · POST `/properties/:id/archive` (Landlord)

### Units
GET `/properties/:propertyId/units` · POST `/properties/:propertyId/units` (Landlord/PM) · GET `/units/:id` · PATCH `/units/:id` (Landlord/PM) · DELETE `/units/:id` (Landlord)

### Listings *(V2)*
POST `/units/:unitId/listing` (Landlord) · PATCH `/listings/:id` (Landlord) · POST `/listings/:id/publish` (Landlord) · POST `/listings/:id/unpublish` (Landlord) · GET `/public/listings/:id` (Public) · POST `/public/listings/:id/leads` (Public) · GET `/listings/:id/leads` (Landlord)

### Applications *(V2)*
POST `/units/:unitId/application-link` (Landlord, generates tokenized link) · GET `/public/apply/:token` (Public) · POST `/public/apply/:token` (Public, submits application) · GET `/applications` (Landlord) · PATCH `/applications/:id/status` (Landlord) · POST `/applications/:id/convert-to-lease` (Landlord)

### Leases
GET `/leases` · POST `/leases` (Landlord/PM) · GET `/leases/:id` · PATCH `/leases/:id` (Landlord/PM) · POST `/leases/:id/terminate` (Landlord/PM) · POST `/leases/:id/renew` (Landlord/PM) · GET `/leases/:id/document` · POST `/leases/:id/sign` (signature capture)

### Payments
GET `/leases/:leaseId/payments` · POST `/leases/:leaseId/payments/manual` (Landlord/PM) · POST `/leases/:leaseId/payments/stripe-intent` (Tenant) · POST `/webhooks/stripe` (Stripe signature) · GET `/payments/summary` (Landlord/PM) · POST `/payments/:id/refund` (Landlord)

### Expenses *(V2)*
GET `/properties/:propertyId/expenses` (Landlord) · POST `/properties/:propertyId/expenses` (Landlord) · DELETE `/expenses/:id` (Landlord)

### Maintenance
GET `/maintenance-requests` · POST `/maintenance-requests` (Tenant) · GET `/maintenance-requests/:id` · PATCH `/maintenance-requests/:id/status` (Landlord/PM) · POST `/maintenance-requests/:id/assign` (Landlord) · POST `/maintenance-requests/:id/photos` · POST `/maintenance-requests/:id/comments`

### Vendors *(V2)*
GET `/vendors` (Landlord) · POST `/vendors` (Landlord) · PATCH `/vendors/:id` (Landlord) · DELETE `/vendors/:id` (Landlord)

### Messaging *(V2)*
GET `/leases/:leaseId/messages` · POST `/leases/:leaseId/messages` · PATCH `/messages/:id/read`

### Notifications
GET `/notifications` · PATCH `/notifications/:id/read` · PATCH `/notifications/read-all`

### Dashboard
GET `/dashboard/landlord` · GET `/dashboard/tenant`

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 7. VISUAL DESIGN SPECIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Visual Mood:** Trustworthy, calm, professional fintech-dashboard feel — this handles money and homes.

**Colors:** Primary `#1E3A5F` (navy) · Primary Light `#3B6EA5` · Accent/Success `#2F9E44` · Warning `#E8A33D` · Danger `#D64545` · Background `#F7F8FA` · Surface `#FFFFFF` · Border `#E2E5EA` · Text Primary `#1A1D23` · Text Secondary `#6B7280`

**Typography:** Inter (Google Font) for headings (600/700) and body (400/500); tabular-nums enabled for financial figures. Scale: H1 32px / H2 24px / H3 20px / Body 15px / Caption 13px.

**Spacing:** 4px base grid (4/8/12/16/24/32/48/64). Card padding 24px, section gaps 32px, form field gaps 16px.

**Border Radius:** Cards 12px, buttons/inputs 8px, badges 999px.

**Shadows:** Card `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)`; modal `0 10px 25px rgba(0,0,0,0.12)` — kept subtle to avoid visual noise in a data-dense app.

**Animation:** Fast, subtle (150–200ms ease-out); skeleton loaders over spinners.

**Icons:** Lucide, 1.5px stroke, outline style.

**Images:** Real photography (16:9 crop, rounded corners) for property/unit/listing photos; simple line-art illustrations for empty states — public listing pages should feel more "marketing polished" than the internal dashboard.

**Responsive Notes:** Breakpoints mobile <640px / tablet 640–1024px / desktop >1024px. Sidebar → bottom tab bar on mobile. Tables → stacked cards below 768px. Tenant portal and public listing pages mobile-first. 44px minimum touch targets.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 8. AI FEATURE SPECIFICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Skipped — no AI features in scope.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 9. THIRD-PARTY SERVICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Service | Role | Free Plan | Integration |
|---|---|---|---|
| **Supabase** | Postgres DB + Auth + Storage + Realtime | Free: 500MB DB, 1GB storage, 50k MAU | `@supabase/supabase-js`; Prisma connects via Postgres connection string |
| **Stripe** | Rent payments (card + ACH), refunds | Free (pay-per-txn: 2.9%+30¢ card) | Stripe Node SDK + Stripe.js/Elements; webhook endpoint |
| **Resend** | Transactional email | Free: 3,000/mo | Resend Node SDK, triggered on backend events |
| **signature_pad (OSS npm package)** | Free e-signature capture | Free (open-source) | Client-side canvas library, image posted to backend and stamped onto PDF |
| **Vercel** | Frontend hosting | Free tier | Git-connected auto-deploy |
| **Railway** | Backend + Postgres hosting | Free credit, then ~$5–10/mo | Git-connected auto-deploy |
| **Sentry** (recommended) | Error tracking | Free: 5k errors/mo | SDK on both frontend and backend |

