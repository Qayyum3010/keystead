═══════════════════════════════════════════════════════════════
KEYSTEAD — IMPLEMENTATION PLAN
═══════════════════════════════════════════════════════════════

PHASE 0: ENVIRONMENT AND PREREQUISITES
Goal: Get every tool, account, and credential ready before writing code.
Why first: Nothing else can start without accounts, keys, and local tooling in place.

0.1 Install Node.js (LTS 20.x), npm/pnpm, and Git locally.
0.2 Install VS Code (or preferred editor) with ESLint, Prettier, Tailwind CSS IntelliSense extensions.
0.3 Create GitHub repository "keystead" (monorepo: /frontend, /backend, /shared).
0.4 Create Supabase account/project (Postgres + Auth + Storage + Realtime).
0.5 Create Stripe account (test mode), retrieve test publishable/secret keys.
0.6 Create Resend account, verify sending domain (or use resend.dev for dev).
0.7 Create Vercel account (frontend hosting) and Railway account (backend hosting).
0.8 Create Sentry account/project for error tracking.
0.9 Set up local `.env` file structure and `.env.example` templates for both frontend and backend.
0.10 Install global CLI tools: Supabase CLI, Vercel CLI, Railway CLI.

PHASE 1: PROJECT INITIALIZATION AND CONFIGURATION
Goal: Scaffold both frontend and backend projects with base tooling.
Why next: Establishes the skeleton every later phase builds inside.

1.1 Scaffold backend: Node.js + Express + TypeScript project in /backend.
1.2 Configure TypeScript (tsconfig.json), ESLint, Prettier for backend.
1.3 Scaffold frontend: React + Vite + TypeScript project in /frontend.
1.4 Configure TypeScript, ESLint, Prettier for frontend.
1.5 Install and configure Tailwind CSS in frontend (tailwind.config.js with Keystead design tokens: colors, spacing, radius, fonts from DESIGN_SYSTEM.md).
1.6 Install and configure shadcn/ui component library base.
1.7 Install Framer Motion, lucide-react (icons), React Router, React Query (TanStack Query).
1.8 Set up shared TypeScript types package (/shared) for API contracts (User, Property, Unit, Lease, Payment, etc.).
1.9 Configure Prisma ORM in backend, connect to Supabase Postgres connection string.
1.10 Set up dark mode infrastructure: Tailwind `darkMode: 'class'`, ThemeProvider context, CSS variable tokens for light/dark from DESIGN_SYSTEM.md.
1.11 Set up base folder structure for frontend (components/, pages/, hooks/, lib/, layouts/, styles/) and backend (routes/, controllers/, services/, middleware/, prisma/).
1.12 Configure CORS in Express to allow frontend origin.
1.13 Set up Zod for backend request validation.
1.14 Initial commit and push to GitHub.

PHASE 2: DATABASE SETUP AND SCHEMA
Goal: Model and migrate the full Keystead relational schema.
Why next: All backend logic and API routes depend on the schema existing.

2.1 Write Prisma schema for `users` table (role enum, email, password_hash, etc.).
2.2 Write Prisma schema for `properties`, `property_managers`.
2.3 Write Prisma schema for `units`.
2.4 Write Prisma schema for `leases` (with partial unique index for one active lease per unit).
2.5 Write Prisma schema for `payments`.
2.6 Write Prisma schema for `maintenance_requests`, `maintenance_photos`, `maintenance_comments`.
2.7 Write Prisma schema for `notifications`.
2.8 Write Prisma schema for V2 tables: `unit_listings`, `listing_photos`, `listing_leads`, `rental_applications`, `lease_signatures`, `vendors`, `messages`, `expenses`.
2.9 Add indexes (FKs, status, due_date) and `ON DELETE RESTRICT` on financial/historical tables.
2.10 Run `prisma migrate dev` to generate and apply initial migration.
2.11 Seed script: create demo landlord, properties, units, tenants, leases, payments for local dev/testing.
2.12 Enable and configure Supabase Row-Level Security (RLS) policies per table (landlord isolation, tenant isolation).
2.13 Verify RLS via direct API calls (tenant cannot query another tenant's lease by guessing ID).

PHASE 3: AUTHENTICATION SYSTEM
Goal: Full auth flow — signup, login, invite-based accounts, password reset, roles.
Why next: Nearly every route and screen requires an authenticated user/role.

3.1 Configure Supabase Auth in backend (service role key) and frontend (anon key).
3.2 Build `POST /auth/signup` (landlord email/password signup + verification email trigger).
3.3 Build `POST /auth/login` (returns JWT/session).
3.4 Build `POST /auth/logout`.
3.5 Build `GET /auth/me` (returns current user + role).
3.6 Build `POST /auth/forgot-password` and `POST /auth/reset-password`.
3.7 Build invite system: `POST /properties/:id/invite-manager` and tenant invite (tied to lease creation) — generates tokenized invite.
3.8 Build `POST /auth/accept-invite` (validates token, sets password, activates account).
3.9 Build email verification flow (Resend-triggered email + verify endpoint).
3.10 Middleware: `requireAuth`, `requireRole(role)`, `requirePropertyAccess` (for PM scoping).
3.11 Frontend: AuthContext/AuthProvider, useAuth hook, token storage (httpOnly cookie or secure storage).
3.12 Frontend: ProtectedRoute wrapper component with role-based redirect logic.
3.13 Frontend: Role-based redirect on login (Landlord/PM → /dashboard, Tenant → /portal).

PHASE 4: BACKEND API AND SERVER LOGIC
Goal: Build all REST endpoints for core business logic.
Why next: Frontend screens need real endpoints to call; business rules (rent calc, late fees) live server-side only.

4.1 Properties CRUD routes (GET/POST/PATCH/DELETE /properties, archive, invite-manager).
4.2 Units CRUD routes (GET/POST/PATCH/DELETE /units) scoped to property.
4.3 Leases routes: create, get, update, terminate, renew, document, sign.
4.4 Lease business logic service: rent due-day validation, active-lease-per-unit enforcement, late fee config validation.
4.5 Automated monthly rent charge generation job (cron/scheduled function) — creates payment "due" record per lease each month.
4.6 Automated late fee calculation job — flags overdue payments post grace period, appends late fee charge.
4.7 Payments routes: manual payment recording, Stripe payment intent creation, payment summary, refund.
4.8 Stripe webhook handler (`POST /webhooks/stripe`) — payment succeeded/failed events update ledger.
4.9 Maintenance routes: create, list (scoped), status update, assign, photos, comments.
4.10 Notifications routes: list, mark read, mark-all-read; internal notification-creation service used by other routes.
4.11 Dashboard aggregation routes: `/dashboard/landlord`, `/dashboard/tenant` (occupancy, income, tickets, expiring leases).
4.12 Tenant directory route (`GET /tenants`) with search/filter.
4.13 Team management routes (invite PM, revoke access, list team).
4.14 Reports route: financial summary aggregation (income, delinquency).
4.15 CSV export endpoint for payments.
4.16 File upload service: signed URL generation for Supabase Storage (lease PDFs, maintenance photos).
4.17 Lease PDF generation service using `pdf-lib` (template fill from lease data).
4.18 Rate limiting middleware on auth and payment routes.
4.19 Global error-handling middleware (consistent JSON error shape).
4.20 V2 routes (build now or defer per your timeline): listings, leads, applications, vendors, messages.

PHASE 5: FRONTEND FOUNDATION
Goal: App shell, routing, layout, navigation, dark mode toggle, responsive scaffolding.
Why next: Every screen in Phase 7 is inserted into this shell.

5.1 Set up React Router route tree matching NAVIGATION MAP (public, landlord/PM, tenant portal, public listings, utility).
5.2 Build root App.tsx with providers (AuthProvider, ThemeProvider, QueryClientProvider, Router).
5.3 Build Landlord/PM app shell: SideNavBar + TopNavBar layout component.
5.4 Build Tenant Portal app shell: bottom tab bar (mobile) / top nav (desktop) layout component.
5.5 Build shared UI primitives: Button, Input, Select, Textarea, Modal, Toast, Badge, Card, Table (per DESIGN_SYSTEM.md tokens) using shadcn/ui as base.
5.6 Implement dark mode: ThemeToggle component, `dark` class on `<html>`, persisted preference (localStorage), CSS variables for both palettes wired into Tailwind config.
5.7 Build 404 and 500 error boundary pages.
5.8 Build global Toast/notification system for success/error feedback.
5.9 Build Skeleton loading components (cards, table rows).
5.10 Set up React Query global config (staleTime, retry, error handling) and API client (axios/fetch wrapper with auth header injection).
5.11 Build responsive breakpoint utilities/hooks (useMediaQuery) for conditional rendering.
5.12 Verify shell renders correctly at desktop/tablet/mobile before building pages.

PHASE 6: ANIMATION AND MOTION SETUP
Goal: Configure Framer Motion conventions for consistent, subtle motion.
Why next: Establishes reusable animation primitives before dozens of screens need them.

6.1 Install/configure Framer Motion; create `variants.ts` with fade/slide/scale presets (150–200ms ease-out per design system).
6.2 Build AnimatedModal wrapper (entry/exit transitions) used by all modals.
6.3 Build PageTransition wrapper for route changes (subtle fade).
6.4 Build micro-interaction helpers: button press scale, card hover lift, success checkmark pop-in.
6.5 Build toast enter/exit animation.

PHASE 7: FRONTEND — PAGE BY PAGE
Goal: Build every screen from the screen inventory, desktop first then fully responsive.
Why next: Core deliverable — the actual product UI, built on the shell/auth/API foundations above.

(Structure repeats per screen: 7.X.1 desktop build, 7.X.2 responsive pass)

7.1 Landing Page
7.2 404 / 500 pages
7.3 Sign Up
7.4 Log In
7.5 Forgot Password
7.6 Reset Password
7.7 Verify Email
7.8 Accept Invite
7.9 Onboarding Wizard (3 steps)
7.10 Landlord Dashboard
7.11 Properties List
7.12 Add/Edit Property
7.13 Property Detail (Units tab, Financials tab, Leads tab)
7.14 Unit Detail
7.15 Leases List
7.16 Create Lease
7.17 Lease Detail
7.18 Record Manual Payment (modal)
7.19 Payments Overview
7.20 Maintenance Queue
7.21 Maintenance Detail (Landlord/PM view)
7.22 Tenant Directory
7.23 Tenant Detail
7.24 Team (Property Managers)
7.25 Reports / Financials
7.26 Account Settings
7.27 Notification Settings
7.28 Notifications Panel
7.29 Tenant Dashboard
7.30 Tenant Lease View
7.31 Lease Signature (V2)
7.32 Tenant Payments
7.33 Make a Payment (Stripe checkout)
7.34 Payment Success screen
7.35 Tenant Maintenance List
7.36 Submit Maintenance Request
7.37 Maintenance Detail (Tenant view)
7.38 Tenant Account Settings
7.39 Messages / Inbox (V2)
7.40 Message Thread (V2)
7.41 Create/Edit Listing (V2)
7.42 Public Listing Page (V2)
7.43 Listing Leads (V2)
7.44 Rental Application Form (V2)
7.45 Applications Dashboard (V2)
7.46 Application Detail (V2)
7.47 Vendor Directory (V2)
7.48 Dark mode visual QA pass across every screen built above.

PHASE 8: AI FEATURE INTEGRATION
Skipped — no AI features in scope per project spec (Section 8: "Skipped — no AI features in scope").

PHASE 9: CONNECT FRONTEND TO BACKEND
Goal: Replace any mocked data with live API calls; wire all mutations.
Why next: Screens were built with static content — now they must be data-driven end-to-end.

9.1 Build typed API client functions per resource (properties.ts, units.ts, leases.ts, payments.ts, maintenance.ts, notifications.ts, auth.ts).
9.2 Wire React Query hooks (useProperties, useLease, usePayments, etc.) into each screen built in Phase 7.
9.3 Wire all forms (Create Property, Create Lease, Record Payment, Submit Maintenance) to POST/PATCH mutations with optimistic updates where appropriate.
9.4 Wire Stripe Elements/Payment Element into "Make a Payment" screen, calling `/leases/:id/payments/stripe-intent`.
9.5 Wire file upload flows (property photo, maintenance photos, lease PDF) to signed-URL upload service.
9.6 Wire dashboard aggregation data (stat cards, charts) to `/dashboard/landlord` and `/dashboard/tenant`.
9.7 Wire notification bell to real-time or polling fetch of `/notifications`.
9.8 End-to-end smoke test: signup → onboarding → create property/unit/lease → tenant accepts invite → pays rent → submits maintenance ticket → landlord resolves it.

PHASE 10: THIRD-PARTY INTEGRATIONS
Goal: Finalize Stripe, Resend, Supabase Storage, Supabase Realtime wiring end-to-end (beyond stub calls in Phase 4/9).
Why next: These external services need dedicated hardening — webhooks, retries, domain verification — that goes beyond a single route.

10.1 Stripe: switch between test/live key handling via env, confirm webhook signature verification, handle ACH-specific flows.
10.2 Resend: implement every transactional email template (invite, payment confirmation, payment received, rent due reminder, overdue alert, late fee applied, new maintenance request, maintenance status update, lease expiring soon).
10.3 Verify custom sending domain in Resend to avoid spam flagging.
10.4 Supabase Storage: enforce private buckets, verify signed URL expiration, test access-denied on unauthorized fetch.
10.5 Supabase Realtime (V2): wire live notification delivery and maintenance comment sync channels; add polling fallback if socket drops.
10.6 Google Calendar sync (V2, optional) — stub or implement lease/maintenance date export.

PHASE 11: SAAS PAYMENTS AND BILLING
Skipped — Keystead is explicitly not a SaaS billing product (Section 10: "Skipped — confirmed not a SaaS product"). Stripe is used only for tenant rent payments, already covered in Phases 4/9/10.

PHASE 12: ERROR HANDLING, LOADING STATES, EDGE CASES
Goal: Make the app resilient — no blank screens, no silent failures.
Why next: Core flows work by now; this phase hardens them against real-world conditions.

12.1 Add empty states to every list/table screen (Properties, Units, Leases, Payments, Maintenance, Tenants, Applications, Vendors, Messages).
12.2 Add skeleton loaders to every data-fetching screen.
12.3 Add inline form validation errors (client-side Zod schemas mirroring backend).
12.4 Add confirmation modals for all destructive actions (delete property, delete unit, terminate lease, revoke PM, close ticket).
12.5 Add toast success/error feedback to every mutation (create/update/delete).
12.6 Handle Stripe payment failure states (card declined) with retry UI.
12.7 Handle expired/invalid invite and reset-password tokens with clear messaging.
12.8 Handle 401/403 responses globally (redirect to login, show "access denied").
12.9 Add React ErrorBoundary around route tree, wired to 500 page.
12.10 Handle offline/network-failure state (toast + retry button on failed queries).

PHASE 13: FULL RESPONSIVENESS AUDIT
Goal: Verify every screen at desktop/tablet/mobile against DESIGN_SYSTEM.md breakpoint rules.
Why next: Individual screens were responsive-passed in Phase 7; this is a holistic cross-screen consistency audit.

13.1 Audit sidebar → mobile drawer transform behavior across all landlord/PM screens.
13.2 Audit table → stacked card transform on all data tables (Leases, Payments, Maintenance, Tenants, Applications).
13.3 Audit tab bars → horizontal scroll pills on mobile (Property Detail, Unit Detail).
13.4 Audit modal → full-screen bottom sheet behavior on mobile (Record Payment, Invite Manager, Add Vendor).
13.5 Audit form pages (Create Lease, Add Property, Onboarding) single-column integrity at 375px.
13.6 Audit touch target sizes (44px minimum) on all icon buttons and nav items.
13.7 Audit tenant portal bottom tab bar visibility/z-index across all tenant screens.
13.8 Cross-browser check (Chrome, Safari, Firefox) at all three breakpoints.
13.9 Dark mode responsive check — confirm no contrast/legibility regressions at any breakpoint.

PHASE 14: PERFORMANCE OPTIMIZATION
Goal: Fast initial load and snappy interactions.
Why next: Functional and responsive app now gets tuned before real users hit it.

14.1 Add route-based code splitting (React.lazy) for landlord vs. tenant bundles.
14.2 Add lazy loading for property/unit/listing images.
14.3 Configure React Query caching (staleTime/cacheTime) to reduce redundant fetches.
14.4 Add database indexes review — confirm all frequently filtered fields indexed (Prisma schema audit from Phase 2).
14.5 Add pagination to all list endpoints not yet paginated (Phase 4 audit).
14.6 Run Lighthouse audit on key pages (Landing, Dashboard, Tenant Portal) and fix flagged issues.
14.7 Optimize bundle size (analyze with `vite-bundle-visualizer`, remove unused deps).
14.8 Add PgBouncer/Prisma Accelerate connection pooling config for Railway deployment.

PHASE 15: TESTING AND BUG FIXING
Goal: Catch regressions before shipping.
Why next: Final quality gate before deployment.

15.1 Write unit tests for backend business logic (rent calculation, late fee logic, lease validation) using Vitest/Jest.
15.2 Write integration tests for critical API routes (auth, leases, payments) with a test database.
15.3 Write RLS policy tests (tenant cannot access another tenant's data).
15.4 Manual QA pass: full landlord onboarding journey.
15.5 Manual QA pass: full tenant journey (invite → pay rent → submit maintenance).
15.6 Manual QA pass: PM scoped-access journey (cannot see unassigned properties).
15.7 Manual QA pass: V2 features (listings, applications, messaging) if built.
15.8 Bug triage and fix pass based on all QA findings above.
15.9 Regression pass after fixes — retest previously broken flows.

PHASE 16: DEPLOYMENT
Goal: Ship to production.
Why next: App is tested and stable — now it goes live.

16.1 Configure Vercel project, link GitHub repo, set frontend env vars (VITE_ prefixed).
16.2 Configure Railway project, link GitHub repo, set backend env vars (DB URL, Stripe live keys, Resend key, Supabase service key, JWT secret).
16.3 Set production CORS origin on backend to the deployed Vercel domain.
16.4 Run Prisma migrations against production Supabase database.
16.5 Configure Stripe webhook endpoint URL in Stripe dashboard pointing to production backend.
16.6 Configure custom domain (if applicable) and SSL for both frontend and backend.
16.7 Switch Stripe keys from test to live; verify a real low-value transaction end-to-end.
16.8 Smoke test production: signup, login, create property, invite tenant, pay rent, submit maintenance ticket.
16.9 Configure automated daily database backups on Supabase.

PHASE 17: POST-LAUNCH
Goal: Monitor health, catch issues fast, plan iteration.
Why last: Only relevant once real traffic exists.

17.1 Install and configure Sentry SDK on frontend and backend; verify test error capture.
17.2 Set up uptime monitoring (e.g., simple cron ping or Railway/Vercel built-in).
17.3 Set up basic analytics (page views, signup conversion) — e.g., Plausible or Vercel Analytics.
17.4 Create a feedback/bug-report channel (thumbs-down equivalent, or simple support email).
17.5 Review Sentry error logs weekly for first month; triage and fix top issues.
17.6 Plan V2 feature rollout schedule (listings, applications, messaging, real-time, i18n) if not built in Phase 7.
═══════════════════════════════════════════════════════════════