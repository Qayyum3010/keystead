═══════════════════════════════════════════════════════════════
KEYSTEAD — GRANULAR SUBTASKS
═══════════════════════════════════════════════════════════════

PHASE 0: ENVIRONMENT AND PREREQUISITES

[x] 0.1.1 — Install Node.js LTS and Git — Install Node 20.x LTS and Git on dev machine, verify with `node -v` and `git --version` — Files: none — Done when: both commands return version numbers — Dependency: none
[x] 0.1.2 — Install package manager — Install pnpm globally via `npm i -g pnpm` — Files: none — Done when: `pnpm -v` works — Dependency: 0.1.1
[x] 0.2.1 — Configure editor — Install VS Code extensions: ESLint, Prettier, Tailwind CSS IntelliSense — Files: none — Done when: extensions show installed in VS Code — Dependency: none
[x] 0.3.1 — Create GitHub repo — Create empty "keystead" repo on GitHub, clone locally, create /frontend and /backend folders — Files: /README.md — Done when: repo cloned locally with two empty folders committed — Dependency: 0.1.1
[x] 0.4.1 — Create Supabase project — Sign up, create new Supabase project named "keystead", note project URL and anon/service keys — Files: none — Done when: Supabase dashboard shows active project — Dependency: none
[x] 0.5.1 — Create Stripe test account — Sign up for Stripe, enable test mode, copy test publishable and secret keys — Files: none — Done when: keys visible in Stripe dashboard — Dependency: none
[x] 0.6.1 — Create Resend account — Sign up for Resend, generate API key — Files: none — Done when: API key generated — Dependency: none
[x] 0.7.1 — Create Vercel + Railway accounts — Sign up for both, connect GitHub account to each — Files: none — Done when: both dashboards show connected GitHub — Dependency: 0.3.1
[x] 0.8.1 — Create Sentry project — Sign up for Sentry, create project for "keystead-frontend" and "keystead-backend" — Files: none — Done when: two Sentry DSNs available — Dependency: none
[x] 0.9.1 — Create env templates — Create `.env.example` in /frontend and /backend listing all required variable names (no values) — Files: /frontend/.env.example, /backend/.env.example — Done when: both files list every required key (Supabase, Stripe, Resend, DB URL, JWT secret) — Dependency: 0.4.1, 0.5.1, 0.6.1
[x] 0.10.1 — Install CLIs — Install Supabase CLI, Vercel CLI, Railway CLI globally — Files: none — Done when: `supabase -v`, `vercel -v`, `railway -v` all work — Dependency: 0.1.2

PHASE 1: PROJECT INITIALIZATION AND CONFIGURATION

[x] 1.1.1 — Scaffold backend project — Run `npm init` + install express, typescript, ts-node-dev in /backend — Files: /backend/package.json, /backend/tsconfig.json — Done when: `npm run dev` starts a bare Express server on a port — Dependency: 0.1.1
[x] 1.2.1 — Configure backend TS/lint — Add tsconfig strict settings, install/configure ESLint + Prettier for backend — Files: /backend/tsconfig.json, /backend/.eslintrc.cjs, /backend/.prettierrc — Done when: `npm run lint` runs with no config errors — Dependency: 1.1.1
[x] 1.3.1 — Scaffold frontend project — Run `npm create vite@latest frontend -- --template react-ts` — Files: /frontend/package.json, /frontend/vite.config.ts — Done when: `npm run dev` shows default Vite React page — Dependency: 0.1.1
[x] 1.4.1 — Configure frontend TS/lint — Add ESLint + Prettier config matching backend conventions — Files: /frontend/.eslintrc.cjs, /frontend/.prettierrc — Done when: `npm run lint` passes on default Vite files — Dependency: 1.3.1
[x] 1.5.1 — Install Tailwind CSS — Install tailwindcss, postcss, autoprefixer; run init — Files: /frontend/tailwind.config.js, /frontend/postcss.config.js, /frontend/src/index.css — Done when: a test Tailwind class renders styled in the app — Dependency: 1.3.1
[x] 1.5.2 — Add Keystead design tokens to Tailwind config — Add color palette (primary #022448, secondary, tertiary, error, surface tokens), spacing scale (4/8/16/24/48/112px), border radius scale, font family Inter — Files: /frontend/tailwind.config.js — Done when: `bg-primary`, `text-on-primary`, `rounded-lg` classes render correct Keystead colors — Dependency: 1.5.1
[x] 1.6.1 — Install shadcn/ui base — Run shadcn/ui init, install Button, Input, Dialog, Select base components — Files: /frontend/components.json, /frontend/src/components/ui/\* — Done when: a shadcn Button renders on a test page — Dependency: 1.5.2
[x] 1.7.1 — Install animation/routing/data libs — Install framer-motion, lucide-react, react-router-dom, @tanstack/react-query — Files: /frontend/package.json — Done when: all four import without error in a test file — Dependency: 1.3.1
[x] 1.8.1 — Create shared types package — Create /shared folder with TS interfaces: User, Property, Unit, Lease, Payment, MaintenanceRequest, Notification — Files: /shared/types/index.ts — Done when: types compile with no errors and are importable from both frontend/backend via path alias — Dependency: 1.1.1, 1.3.1
[x] 1.9.1 — Install Prisma — Install prisma + @prisma/client in backend, run `prisma init` — Files: /backend/prisma/schema.prisma, /backend/.env — Done when: `npx prisma --version` works and schema.prisma file exists — Dependency: 1.1.1, 0.4.1
[x] 1.9.2 — Connect Prisma to Supabase — Set DATABASE_URL in /backend/.env to Supabase connection string — Files: /backend/.env — Done when: `npx prisma db pull` connects successfully (even if empty schema) — Dependency: 1.9.1
[x] 1.10.1 — Set up dark mode Tailwind config — Set `darkMode: 'class'` in tailwind.config.js, add dark-mode CSS variable tokens per DESIGN_SYSTEM.md — Files: /frontend/tailwind.config.js, /frontend/src/index.css — Done when: manually adding `class="dark"` to `<html>` changes background/text colors on a test element — Dependency: 1.5.2
[x] 1.10.2 — Build ThemeProvider — Create React context providing theme state (light/dark), toggle function, localStorage persistence — Files: /frontend/src/contexts/ThemeContext.tsx, /frontend/src/hooks/useTheme.ts — Done when: calling toggle from a test button switches `dark` class on `<html>` and persists on reload — Dependency: 1.10.1
[x] 1.11.1 — Create frontend folder structure — Create empty folders: components/, pages/, hooks/, lib/, layouts/, styles/ — Files: /frontend/src/components/.gitkeep, etc. — Done when: folder structure matches plan and is committed — Dependency: 1.3.1
[x] 1.11.2 — Create backend folder structure — Create empty folders: routes/, controllers/, services/, middleware/ — Files: /backend/src/routes/.gitkeep, etc. — Done when: folder structure exists and is committed — Dependency: 1.1.1
[x] 1.12.1 — Configure CORS — Add cors middleware to Express app allowing frontend dev origin — Files: /backend/src/index.ts — Done when: a test fetch from frontend dev server to backend succeeds without CORS error — Dependency: 1.1.1, 1.3.1
[x] 1.13.1 — Install Zod on backend — Install zod, create a sample validation schema and test middleware — Files: /backend/src/middleware/validate.ts — Done when: sending invalid test payload returns 400 with Zod error message — Dependency: 1.1.1
[x] 1.14.1 — Initial commit — Commit all scaffolding from Phase 1 to GitHub — Files: all above — Done when: `git push` succeeds and GitHub shows the commit — Dependency: all above

PHASE 2: DATABASE SETUP AND SCHEMA

[x] 2.1.1 — Define users model — Add `User` model to schema.prisma (id, email, password_hash, full_name, phone, role enum, preferred_language, email_verified, timestamps) — Files: /backend/prisma/schema.prisma — Done when: model compiles with `npx prisma validate` — Dependency: 1.9.2
[x] 2.2.1 — Define properties model — Add `Property` model (landlord_id FK, name, address fields, currency, is_archived) — Files: /backend/prisma/schema.prisma — Done when: `prisma validate` passes with relation to User — Dependency: 2.1.1
[x] 2.2.2 — Define property_managers model — Add `PropertyManager` join model (user_id, property_id, invited_by, status enum) with unique constraint — Files: /backend/prisma/schema.prisma — Done when: validate passes, unique constraint present — Dependency: 2.2.1
[x] 2.3.1 — Define units model — Add `Unit` model (property_id FK, unit_number, bedrooms, bathrooms, sqft, base_rent, status enum) with unique (property_id, unit_number) — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.2.1
[x] 2.4.1 — Define leases model — Add `Lease` model with all fields plus partial unique index for one active lease per unit — Files: /backend/prisma/schema.prisma — Done when: validate passes, index visible in generated SQL preview — Dependency: 2.3.1, 2.1.1
[x] 2.5.1 — Define payments model — Add `Payment` model (lease_id FK, amount, type enum, method enum, status enum, due_date, paid_date, stripe_payment_intent_id, recorded_by, notes) — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.4.1
[x] 2.6.1 — Define maintenance models — Add `MaintenanceRequest`, `MaintenancePhoto`, `MaintenanceComment` models — Files: /backend/prisma/schema.prisma — Done when: validate passes with FKs to Unit and User — Dependency: 2.3.1, 2.1.1
[x] 2.7.1 — Define notifications model — Add `Notification` model (user_id, type, payload JSONB, read_at) — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.1.1
[x] 2.8.1 — Define V2 listing models — Add `UnitListing`, `ListingPhoto`, `ListingLead` models — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.3.1
[x] 2.8.2 — Define V2 application models — Add `RentalApplication` model — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.3.1
[x] 2.8.3 — Define V2 lease signature model — Add `LeaseSignature` model — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.4.1
[x] 2.8.4 — Define V2 vendor/message/expense models — Add `Vendor`, `Message`, `Expense` models — Files: /backend/prisma/schema.prisma — Done when: validate passes — Dependency: 2.2.1
[x] 2.9.1 — Add indexes and delete-restrict rules — Add explicit `@@index` on FK/status/due_date fields; set `onDelete: Restrict` on payments/leases relations — Files: /backend/prisma/schema.prisma — Done when: `prisma format` shows no errors and SQL preview includes RESTRICT — Dependency: 2.1.1–2.8.4
[x] 2.10.1 — Run initial migration — Run `npx prisma migrate dev --name init` — Files: /backend/prisma/migrations/\* — Done when: migration applies successfully to Supabase DB, tables visible in Supabase dashboard — Dependency: 2.9.1
[x] 2.11.1 — Write seed script — Create seed.ts creating 1 landlord, 2 properties, 5 units, 3 tenants, 3 leases, sample payments — Files: /backend/prisma/seed.ts — Done when: `npx prisma db seed` populates DB and rows are visible in Supabase table editor — Dependency: 2.10.1
[x] 2.12.1 — Enable RLS on all tables — Turn on RLS in Supabase for every table — Files: /backend/prisma/rls_policies.sql — Done when: Supabase dashboard shows RLS "enabled" on all tables — Dependency: 2.10.1
[x] 2.12.2 — Write landlord isolation policy — Write RLS policy so landlord only sees own properties/units/leases — Files: /backend/prisma/rls_policies.sql — Done when: policy applied via SQL editor, tested with two landlord accounts — Dependency: 2.12.1
[x] 2.12.3 — Write tenant isolation policy — Write RLS policy so tenant only sees own lease/payments/maintenance — Files: /backend/prisma/rls_policies.sql — Done when: policy applied, tested with two tenant accounts — Dependency: 2.12.1
[x] 2.13.1 — Test RLS via direct API — Attempt to fetch another tenant's lease by guessing ID via raw Supabase REST call — Files: none (manual test, notes in /backend/prisma/RLS_TEST_NOTES.md) — Done when: request returns empty/403, confirming isolation — Dependency: 2.12.2, 2.12.3

PHASE 3: AUTHENTICATION SYSTEM

[x] 3.1.1 — Configure Supabase Auth backend client — Install @supabase/supabase-js in backend, initialize with service role key — Files: /backend/src/lib/supabase.ts — Done when: test script fetches Supabase auth users list — Dependency: 1.9.2
[x] 3.1.2 — Configure Supabase Auth frontend client — Install @supabase/supabase-js in frontend, initialize with anon key — Files: /frontend/src/lib/supabase.ts — Done when: test call to supabase.auth.getSession() returns null without error — Dependency: 1.3.1
[x] 3.2.1 — Build signup endpoint — Create `POST /auth/signup` controller (validates via Zod, creates Supabase auth user + User row, triggers verification email) — Files: /backend/src/routes/auth.ts, /backend/src/controllers/authController.ts — Done when: Postman test creates a user and returns 201 — Dependency: 3.1.1, 2.1.1
[x] 3.3.1 — Build login endpoint — Create `POST /auth/login` (Supabase sign-in, returns session token) — Files: /backend/src/controllers/authController.ts — Done when: Postman test with seeded user returns valid token — Dependency: 3.2.1
[x] 3.4.1 — Build logout endpoint — Create `POST /auth/logout` (invalidates session) — Files: /backend/src/controllers/authController.ts — Done when: Postman test returns 200 and session invalidated — Dependency: 3.3.1
[x] 3.5.1 — Build /auth/me endpoint — Create `GET /auth/me` returning current user + role from token — Files: /backend/src/controllers/authController.ts, /backend/src/middleware/requireAuth.ts — Done when: authenticated request returns correct user JSON — Dependency: 3.3.1
[x] 3.6.1 — Build forgot-password endpoint — Create `POST /auth/forgot-password` (triggers Supabase reset email) — Files: /backend/src/controllers/authController.ts — Done when: Postman test triggers email send (check Resend/Supabase logs) — Dependency: 3.2.1
[x] 3.6.2 — Build reset-password endpoint — Create `POST /auth/reset-password` (validates token, sets new password) — Files: /backend/src/controllers/authController.ts — Done when: Postman test with valid token updates password — Dependency: 3.6.1
[x] 3.7.1 — Build invite-manager endpoint — Create `POST /properties/:id/invite-manager` (creates PropertyManager row status=pending, generates token, sends email) — Files: /backend/src/routes/properties.ts, /backend/src/controllers/propertyController.ts — Done when: Postman test creates pending PM row — Dependency: 2.2.2, 3.2.1
[x] 3.7.2 — Build tenant invite (via lease creation) — Extend lease creation logic to generate tenant invite token and send email — Files: /backend/src/controllers/leaseController.ts (stub for now, full logic in Phase 4) — Done when: invite token generated and stored — Dependency: 3.7.1
[x] 3.8.1 — Build accept-invite endpoint — Create `POST /auth/accept-invite` (validates token, creates/activates user, sets password) — Files: /backend/src/controllers/authController.ts — Done when: Postman test activates a pending PM/tenant account — Dependency: 3.7.1
[x] 3.9.1 — Build email verification endpoint — Create verify-email confirm handler tied to Supabase email confirmation flow — Files: /backend/src/controllers/authController.ts — Done when: clicking verification link sets email_verified=true — Dependency: 3.2.1
[x] 3.10.1 — Build requireAuth middleware — Middleware validates JWT, attaches user to req — Files: /backend/src/middleware/requireAuth.ts — Done when: protected test route rejects requests with no/invalid token — Dependency: 3.1.1
[x] 3.10.2 — Build requireRole middleware — Middleware checks req.user.role against allowed roles — Files: /backend/src/middleware/requireRole.ts — Done when: test route with `requireRole('landlord')` rejects tenant token — Dependency: 3.10.1
[x] 3.10.3 — Build requirePropertyAccess middleware — Middleware checks PM/landlord has access to :propertyId in params — Files: /backend/src/middleware/requirePropertyAccess.ts — Done when: PM token without assignment gets 403 on scoped property — Dependency: 3.10.2, 2.2.2
[x] 3.11.1 — Build AuthContext — React context storing user, session, loading state, login/logout/signup functions — Files: /frontend/src/contexts/AuthContext.tsx — Done when: test component shows logged-in user info after mock login — Dependency: 3.1.2
[x] 3.11.2 — Build useAuth hook — Hook exposing AuthContext values — Files: /frontend/src/hooks/useAuth.ts — Done when: hook returns correct values in a test page — Dependency: 3.11.1
[x] 3.12.1 — Build ProtectedRoute component — Wrapper redirecting unauthenticated users to /login, checks role if specified — Files: /frontend/src/components/ProtectedRoute.tsx — Done when: unauthenticated visit to a wrapped route redirects to /login — Dependency: 3.11.2
[x] 3.13.1 — Implement role-based redirect on login — After successful login, redirect landlord/PM to /dashboard, tenant to /portal — Files: /frontend/src/pages/Login.tsx (stub page for now) — Done when: manual test with seeded landlord and tenant accounts redirects correctly — Dependency: 3.11.2

PHASE 4: BACKEND API AND SERVER LOGIC

[x] 4.1.1 — Build GET/POST /properties — List (scoped to landlord/PM) and create property endpoints — Files: /backend/src/routes/properties.ts, /backend/src/controllers/propertyController.ts — Done when: Postman tests list and create succeed with correct scoping — Dependency: 3.10.2, 2.2.1
[x] 4.1.2 — Build PATCH/DELETE /properties/:id — Update and delete (blocked if active leases) endpoints — Files: /backend/src/controllers/propertyController.ts — Done when: delete with active lease returns 400; without, succeeds — Dependency: 4.1.1
[x] 4.1.3 — Build POST /properties/:id/archive — Archive endpoint sets is_archived=true — Files: /backend/src/controllers/propertyController.ts — Done when: Postman test archives property — Dependency: 4.1.1
[x] 4.2.1 — Build units CRUD routes — GET/POST/PATCH/DELETE /units scoped to property, delete blocked if active lease — Files: /backend/src/routes/units.ts, /backend/src/controllers/unitController.ts — Done when: all four operations tested in Postman — Dependency: 4.1.1, 2.3.1
[x] 4.3.1 — Build POST /leases (create) — Validates unit has no active lease, creates lease, triggers tenant invite — Files: /backend/src/routes/leases.ts, /backend/src/controllers/leaseController.ts — Done when: Postman test creates lease and blocks duplicate active lease on same unit — Dependency: 2.4.1, 3.7.2
[x] 4.3.2 — Build GET /leases and GET /leases/:id — List (filterable) and detail endpoints — Files: /backend/src/controllers/leaseController.ts — Done when: Postman tests return correct scoped data — Dependency: 4.3.1
[x] 4.3.3 — Build PATCH /leases/:id — Update lease terms with audit note — Files: /backend/src/controllers/leaseController.ts — Done when: Postman test updates rent amount — Dependency: 4.3.1
[x] 4.3.4 — Build POST /leases/:id/terminate — Sets status=terminated, releases unit to vacant — Files: /backend/src/controllers/leaseController.ts — Done when: Postman test terminates lease and unit status flips — Dependency: 4.3.1
[x] 4.3.5 — Build POST /leases/:id/renew — Creates new lease term pre-filled from prior — Files: /backend/src/controllers/leaseController.ts — Done when: Postman test creates renewed lease — Dependency: 4.3.1
[x] 4.4.1 — Build lease validation service — Extract rent_due_day, active-lease-per-unit, late fee config validation into a service module — Files: /backend/src/services/leaseService.ts — Done when: unit tests (Vitest) pass for valid/invalid configs — Dependency: 4.3.1
[x] 4.5.1 — Build monthly rent charge job — Scheduled function creates a "due" payment record per active lease each month on due_day — Files: /backend/src/jobs/generateRentCharges.ts — Done when: manually running job against seeded lease creates correct payment row — Dependency: 2.5.1, 4.3.1
[x] 4.5.2 — Schedule the rent charge job — Wire job into a cron scheduler (node-cron or Railway cron) — Files: /backend/src/index.ts, /backend/src/jobs/scheduler.ts — Done when: job logs execution at configured interval in dev — Dependency: 4.5.1
[x] 4.6.1 — Build late fee calculation job — Scheduled function flags overdue payments past grace period, appends late fee charge — Files: /backend/src/jobs/applyLateFees.ts — Done when: manual run against a past-due seeded payment creates late fee row — Dependency: 4.5.1
[x] 4.6.2 — Schedule late fee job — Add to scheduler alongside rent charge job — Files: /backend/src/jobs/scheduler.ts — Done when: both jobs run on schedule in dev logs — Dependency: 4.6.1, 4.5.2
[x] 4.7.1 — Build manual payment endpoint — `POST /leases/:leaseId/payments/manual` — Files: /backend/src/routes/payments.ts, /backend/src/controllers/paymentController.ts — Done when: Postman test records cash payment, ledger balance updates — Dependency: 2.5.1
[x] 4.7.2 — Build Stripe payment intent endpoint — `POST /leases/:leaseId/payments/stripe-intent` — Files: /backend/src/controllers/paymentController.ts, /backend/src/services/stripeService.ts — Done when: Postman test returns valid Stripe client_secret — Dependency: 4.7.1, 0.5.1
[x] 4.7.3 — Build payment summary endpoint — `GET /payments/summary` aggregates collected/overdue/expected — Files: /backend/src/controllers/paymentController.ts — Done when: Postman test returns correct aggregate numbers on seeded data — Dependency: 4.7.1
[x] 4.7.4 — Build refund endpoint — `POST /payments/:id/refund` — Files: /backend/src/controllers/paymentController.ts — Done when: Postman test issues Stripe refund and updates payment status — Dependency: 4.7.2
[x] 4.8.1 — Build Stripe webhook handler — `POST /webhooks/stripe` verifies signature, updates payment status on success/failure — Files: /backend/src/routes/webhooks.ts, /backend/src/controllers/webhookController.ts — Done when: Stripe CLI test event correctly updates a payment row — Dependency: 4.7.2
[x] 4.9.1 — Build maintenance create/list endpoints — `POST /maintenance-requests`, `GET /maintenance-requests` (scoped) — Files: /backend/src/routes/maintenance.ts, /backend/src/controllers/maintenanceController.ts — Done when: Postman tests create and list tickets correctly scoped by role — Dependency: 2.6.1
[x] 4.9.2 — Build maintenance status/assign endpoints — `PATCH /maintenance-requests/:id/status`, `POST /maintenance-requests/:id/assign` — Files: /backend/src/controllers/maintenanceController.ts — Done when: Postman tests update status and assignment — Dependency: 4.9.1
[x] 4.9.3 — Build maintenance photos/comments endpoints — `POST /maintenance-requests/:id/photos`, `POST /maintenance-requests/:id/comments` — Files: /backend/src/controllers/maintenanceController.ts — Done when: Postman tests attach photo URL and post comment — Dependency: 4.9.1
[x] 4.10.1 — Build notification service — Internal service function `createNotification(userId, type, payload)` called by other controllers — Files: /backend/src/services/notificationService.ts — Done when: calling it from a test route creates a Notification row — Dependency: 2.7.1
[x] 4.10.2 — Build notification routes — `GET /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all` — Files: /backend/src/routes/notifications.ts, /backend/src/controllers/notificationController.ts — Done when: Postman tests list and mark-read work — Dependency: 4.10.1
[x] 4.11.1 — Build landlord dashboard aggregation — `GET /dashboard/landlord` returns occupancy%, income vs expected, open tickets, expiring leases — Files: /backend/src/controllers/dashboardController.ts — Done when: Postman test against seeded data returns correct numbers — Dependency: 4.1.1, 4.3.1, 4.7.3, 4.9.1
[x] 4.11.2 — Build tenant dashboard aggregation — `GET /dashboard/tenant` returns balance, lease summary, open tickets — Files: /backend/src/controllers/dashboardController.ts — Done when: Postman test returns correct tenant-scoped data — Dependency: 4.11.1
[x] 4.12.1 — Build tenant directory endpoint — `GET /tenants` with search/filter query params — Files: /backend/src/routes/tenants.ts, /backend/src/controllers/tenantController.ts — Done when: Postman test filters by name correctly — Dependency: 4.3.1
[x] 4.13.1 — Build team management endpoints — List PMs, revoke PM access — Files: /backend/src/routes/team.ts, /backend/src/controllers/teamController.ts — Done when: Postman tests list and revoke PM correctly — Dependency: 3.7.1
[x] 4.14.1 — Build reports endpoint — `GET /reports` returns income by property/month, delinquency rate — Files: /backend/src/controllers/reportController.ts — Done when: Postman test returns correct aggregates — Dependency: 4.7.3
[x] 4.15.1 — Build CSV export endpoint — `GET /payments/export` streams CSV of payment history — Files: /backend/src/controllers/paymentController.ts — Done when: Postman/browser download produces valid CSV with correct rows — Dependency: 4.7.1
[x] 4.16.1 — Build signed upload URL service — Service generates Supabase Storage signed upload URL for a given bucket/path — Files: /backend/src/services/storageService.ts — Done when: test script generates a working signed URL, upload succeeds via curl — Dependency: 0.4.1
[x] 4.16.2 — Build upload endpoint wrapper — `POST /uploads/signed-url` returns signed URL for frontend to use — Files: /backend/src/routes/uploads.ts, /backend/src/controllers/uploadController.ts — Done when: Postman test returns valid signed URL — Dependency: 4.16.1
[x] 4.17.1 — Build lease PDF generation service — Service fills a lease template (pdf-lib) from lease data — Files: /backend/src/services/pdfService.ts, /backend/assets/lease-template.pdf — Done when: test script generates a filled PDF file locally with correct data — Dependency: 4.3.1
[x] 4.17.2 — Wire PDF generation into lease creation — On lease creation, generate PDF, upload to storage, save URL to lease.lease_document_url — Files: /backend/src/controllers/leaseController.ts — Done when: Postman test creates lease and returns a valid document URL — Dependency: 4.17.1, 4.16.1
[x] 4.18.1 — Add rate limiting middleware — Install express-rate-limit, apply to /auth and /payments routes — Files: /backend/src/middleware/rateLimit.ts, /backend/src/index.ts — Done when: 20 rapid requests to /auth/login trigger 429 — Dependency: 3.10.1
[x] 4.19.1 — Build global error handler — Express error middleware returns consistent `{error: {message, code}}` shape — Files: /backend/src/middleware/errorHandler.ts, /backend/src/index.ts — Done when: forcing a thrown error in a test route returns the standard shape — Dependency: 1.1.1
[x] 4.20.1 — Build listings routes (V2) — CRUD + publish/unpublish for unit listings — Files: /backend/src/routes/listings.ts, /backend/src/controllers/listingController.ts — Done when: Postman tests cover create/publish/unpublish — Dependency: 2.8.1
[x] 4.20.2 — Build public listing + leads routes (V2) — `GET /public/listings/:id`, `POST /public/listings/:id/leads` — Files: /backend/src/controllers/listingController.ts — Done when: Postman test (no auth) fetches listing and submits lead — Dependency: 4.20.1
[x] 4.20.3 — Build applications routes (V2) — Tokenized apply link, application submission, review, convert-to-lease — Files: /backend/src/routes/applications.ts, /backend/src/controllers/applicationController.ts — Done when: Postman tests cover full application lifecycle — Dependency: 2.8.2, 4.3.1
[x] 4.20.4 — Build vendors routes (V2) — CRUD for vendor contacts — Files: /backend/src/routes/vendors.ts, /backend/src/controllers/vendorController.ts — Done when: Postman tests cover CRUD — Dependency: 2.8.4
[x] 4.20.5 — Build messaging routes (V2) — Get/post messages per lease — Files: /backend/src/routes/messages.ts, /backend/src/controllers/messageController.ts — Done when: Postman tests send/list messages for a lease — Dependency: 2.8.4

PHASE 5: FRONTEND FOUNDATION

[x] 5.1.1 — Set up route tree (public + auth) — Configure React Router routes for /, /signup, /login, /forgot-password, /reset-password, /verify-email, /accept-invite — Files: /frontend/src/App.tsx, /frontend/src/routes/publicRoutes.tsx — Done when: navigating to each path renders a placeholder page with no console errors — Dependency: 1.7.1
[x] 5.1.2 — Set up route tree (landlord/PM) — Configure routes for /dashboard, /properties, /leases, /payments, /maintenance, /tenants, /team, /reports, /settings/\* — Files: /frontend/src/routes/landlordRoutes.tsx — Done when: each path renders placeholder inside ProtectedRoute — Dependency: 5.1.1, 3.12.1
[x] 5.1.3 — Set up route tree (tenant portal) — Configure routes for /portal and sub-routes (lease, payments, maintenance, settings) — Files: /frontend/src/routes/tenantRoutes.tsx — Done when: each path renders placeholder inside ProtectedRoute with tenant role check — Dependency: 5.1.2
[x] 5.1.4 — Set up route tree (public listings/utility) — Configure /listings/:id, /apply/:token, catch-all 404 — Files: /frontend/src/routes/publicRoutes.tsx — Done when: routes render placeholders — Dependency: 5.1.1
[x] 5.2.1 — Build root App.tsx providers — Wire AuthProvider, ThemeProvider, QueryClientProvider, BrowserRouter together — Files: /frontend/src/App.tsx, /frontend/src/main.tsx — Done when: app renders without provider-related errors — Dependency: 1.7.1, 3.11.1, 1.10.2
[x] 5.3.1 — Build SideNavBar component — Sidebar with logo, nav links, collapsible state — Files: /frontend/src/components/layout/SideNavBar.tsx — Done when: renders all nav items with icons per Keystead nav map, active state highlights current route — Dependency: 5.1.2
[x] 5.3.2 — Build TopNavBar component — Top bar with search (stub), notification bell, avatar menu — Files: /frontend/src/components/layout/TopNavBar.tsx — Done when: renders correctly, avatar menu opens dropdown with Settings/Logout — Dependency: 5.3.1
[x] 5.3.3 — Build LandlordLayout wrapper — Combines SideNavBar + TopNavBar + content outlet — Files: /frontend/src/layouts/LandlordLayout.tsx — Done when: wrapping a placeholder route shows full shell — Dependency: 5.3.1, 5.3.2
[x] 5.4.1 — Build TenantBottomTabBar component — Bottom tab bar with Home/Lease/Payments/Maintenance/More icons — Files: /frontend/src/components/layout/TenantBottomTabBar.tsx — Done when: renders 5 tabs, active state highlights current route — Dependency: 5.1.3
[x] 5.4.2 — Build TenantTopNav component (desktop) — Simplified top nav for tenant desktop view — Files: /frontend/src/components/layout/TenantTopNav.tsx — Done when: renders logo + nav links + avatar — Dependency: 5.4.1
[x] 5.4.3 — Build TenantLayout wrapper — Combines mobile bottom bar (mobile) / top nav (desktop) + content outlet — Files: /frontend/src/layouts/TenantLayout.tsx — Done when: wrapping placeholder route shows correct nav based on viewport — Dependency: 5.4.1, 5.4.2
[x] 5.5.1 — Build Button component — Primary/secondary/ghost/destructive variants per design system — Files: /frontend/src/components/ui/Button.tsx — Done when: all 4 variants render with correct colors/hover/active states — Dependency: 1.6.1, 1.5.2
[x] 5.5.2 — Build Input/Textarea/Select components — Styled form inputs with focus ring, error state, disabled state — Files: /frontend/src/components/ui/Input.tsx, /frontend/src/components/ui/Textarea.tsx, /frontend/src/components/ui/Select.tsx — Done when: all render correctly with focus and error variants — Dependency: 5.5.1
[x] 5.5.3 — Build Modal component — Reusable modal with header/body/footer slots, overlay, close on backdrop click — Files: /frontend/src/components/ui/Modal.tsx — Done when: test modal opens/closes correctly, traps focus — Dependency: 5.5.1
[x] 5.5.4 — Build Toast system — Toast component + ToastProvider + useToast hook — Files: /frontend/src/components/ui/Toast.tsx, /frontend/src/contexts/ToastContext.tsx — Done when: calling `toast.success("msg")` from a test button shows and auto-dismisses toast — Dependency: 5.2.1
[x] 5.5.5 — Build Badge/Card/Table primitives — Status badge, card container, table wrapper components — Files: /frontend/src/components/ui/Badge.tsx, /frontend/src/components/ui/Card.tsx, /frontend/src/components/ui/Table.tsx — Done when: each renders with design-system styling in a test page — Dependency: 5.5.1
[x] 5.6.1 — Build ThemeToggle component — Button that calls useTheme().toggle(), shows sun/moon icon — Files: /frontend/src/components/ui/ThemeToggle.tsx — Done when: clicking toggles dark class on html and icon swaps — Dependency: 1.10.2
[x] 5.6.2 — Place ThemeToggle in TopNavBar — Add ThemeToggle button to both landlord TopNavBar and tenant TopNav — Files: /frontend/src/components/layout/TopNavBar.tsx, /frontend/src/components/layout/TenantTopNav.tsx — Done when: toggle visible and functional in both layouts — Dependency: 5.6.1, 5.3.2, 5.4.2
[x] 5.7.1 — Build 404 page — Build per Stitch design (illustration, heading, CTA button) — Files: /frontend/src/pages/NotFound.tsx — Done when: matches Stitch 404 screen, button routes to /dashboard or / based on auth state — Dependency: 5.1.4
[x] 5.7.2 — Build 500 error page — Build per Stitch design (illustration, Try Again, Go to Dashboard) — Files: /frontend/src/pages/ServerError.tsx — Done when: matches Stitch 500 screen, Try Again reloads page — Dependency: 5.7.1
[x] 5.8.1 — Wire ToastProvider globally — Ensure ToastProvider wraps App so any page can call useToast — Files: /frontend/src/App.tsx — Done when: toast fires correctly from a deeply nested test component — Dependency: 5.5.4, 5.2.1
[x] 5.9.1 — Build SkeletonCard/SkeletonRow components — Pulsing placeholder components for cards and table rows — Files: /frontend/src/components/ui/Skeleton.tsx — Done when: renders animated gray placeholder blocks — Dependency: 5.5.5
[x] 5.10.1 — Configure React Query client — Set default staleTime, retry count, error handling — Files: /frontend/src/lib/queryClient.ts — Done when: QueryClientProvider uses this config in App.tsx — Dependency: 1.7.1
[x] 5.10.2 — Build API client wrapper — Axios/fetch instance with base URL, auth header injection from AuthContext token — Files: /frontend/src/lib/apiClient.ts — Done when: test call to /auth/me via this client succeeds with token attached — Dependency: 3.11.1, 5.10.1
[x] 5.11.1 — Build useMediaQuery hook — Hook returning boolean for breakpoint match (mobile/tablet/desktop) — Files: /frontend/src/hooks/useMediaQuery.ts — Done when: test component conditionally renders based on window resize — Dependency: 1.3.1
[x] 5.12.1 — Verify shell at all breakpoints — Manually resize browser to 1280px/768px/375px, confirm sidebar/topnav/bottom-tab render correctly at each — Files: none (manual QA) — Done when: no layout breakage observed at any of the three sizes — Dependency: 5.3.3, 5.4.3

PHASE 6: ANIMATION AND MOTION SETUP

[x] 6.1.1 — Create motion variants file — Define fade, slide-up, scale-in Framer Motion variants (150–200ms ease-out) — Files: /frontend/src/lib/motionVariants.ts — Done when: variants importable and apply correctly to a test motion.div — Dependency: 1.7.1
[x] 6.2.1 — Build AnimatedModal wrapper — Wrap Modal component with Framer Motion enter/exit transitions — Files: /frontend/src/components/ui/AnimatedModal.tsx — Done when: modal fades/scales in and out smoothly on open/close — Dependency: 5.5.3, 6.1.1
[x] 6.3.1 — Build PageTransition wrapper — Wrap route outlet with subtle fade transition on route change — Files: /frontend/src/components/layout/PageTransition.tsx — Done when: navigating between two placeholder routes shows smooth fade — Dependency: 6.1.1, 5.1.1
[x] 6.4.1 — Build micro-interaction utility classes — Add button press scale (`active:scale-95`) and card hover lift utility to Tailwind/Button/Card components — Files: /frontend/src/components/ui/Button.tsx, /frontend/src/components/ui/Card.tsx — Done when: clicking button visibly scales down; hovering card lifts with shadow — Dependency: 5.5.1, 5.5.5
[x] 6.5.1 — Build toast animation — Add slide-in-from-top/fade animation to Toast component — Files: /frontend/src/components/ui/Toast.tsx — Done when: toast animates in/out smoothly — Dependency: 5.5.4, 6.1.1

PHASE 7: FRONTEND — PAGE BY PAGE
(Each screen follows the same two-subtask pattern; listed per screen below)

[x] 7.1.1 — Build Landing Page desktop layout — Build hero, feature grid (4 cards), how-it-works steps, CTA section, footer per Stitch landing design — Files: /frontend/src/pages/Landing.tsx — Done when: matches Stitch layout at 1280px with working nav links to /signup and /login — Dependency: 5.1.1, 1.5.2
[x] 7.1.2 — Make Landing Page responsive — Tablet: feature grid 2 columns; Mobile: hamburger nav, single-column feature grid, stacked hero — Files: /frontend/src/pages/Landing.tsx — Done when: verified correct at 768px and 375px — Dependency: 7.1.1

[x] 7.2.1 — Build 404/500 pages desktop layout — (already built in 5.7.1/5.7.2, verify against final design tokens) — Files: /frontend/src/pages/NotFound.tsx, /frontend/src/pages/ServerError.tsx — Done when: pixel-matches Stitch design at 1280px — Dependency: 5.7.1, 5.7.2
[x] 7.2.2 — Make 404/500 responsive — Illustration scales down, content stays centered at mobile — Files: /frontend/src/pages/NotFound.tsx, /frontend/src/pages/ServerError.tsx — Done when: verified at 768px and 375px — Dependency: 7.2.1

[x] 7.3.1 — Build Sign Up desktop layout — Centered card form with name/email/password/confirm fields, password strength bar, terms checkbox, submit button — Files: /frontend/src/pages/Signup.tsx — Done when: form renders matching Stitch design, client-side Zod validation shows inline errors — Dependency: 5.5.2, 3.2.1
[x] 7.3.2 — Wire Sign Up to backend — Connect form submit to POST /auth/signup, handle success (redirect to /verify-email) and duplicate-email error — Files: /frontend/src/pages/Signup.tsx, /frontend/src/lib/api/auth.ts — Done when: creating a real account via UI succeeds and redirects — Dependency: 7.3.1, 5.10.2
[x] 7.3.3 — Make Sign Up responsive — Card full-width minus margin on mobile, fields already stacked — Files: /frontend/src/pages/Signup.tsx — Done when: verified at 768px and 375px — Dependency: 7.3.2

[x] 7.4.1 — Build Log In desktop layout — Centered card, email/password fields, remember me, forgot-password link, error banner — Files: /frontend/src/pages/Login.tsx — Done when: matches Stitch design at 1280px — Dependency: 5.5.2
[x] 7.4.2 — Wire Log In to backend — Connect submit to POST /auth/login, store session, redirect by role — Files: /frontend/src/pages/Login.tsx, /frontend/src/lib/api/auth.ts — Done when: login with seeded landlord/tenant redirects correctly — Dependency: 7.4.1, 3.13.1
[x] 7.4.3 — Make Log In responsive — Verify card and fields at tablet/mobile — Files: /frontend/src/pages/Login.tsx — Done when: verified at 768px and 375px — Dependency: 7.4.2

[x] 7.5.1 — Build Forgot Password desktop layout — Email field + submit + confirmation state per Stitch design — Files: /frontend/src/pages/ForgotPassword.tsx — Done when: matches design, toggles to confirmation state on submit — Dependency: 5.5.2
[x] 7.5.2 — Wire Forgot Password to backend — Connect to POST /auth/forgot-password — Files: /frontend/src/pages/ForgotPassword.tsx — Done when: real email triggers via Resend/Supabase — Dependency: 7.5.1, 3.6.1
[x] 7.5.3 — Make Forgot Password responsive — Verify at tablet/mobile — Files: /frontend/src/pages/ForgotPassword.tsx — Done when: verified at 768px and 375px — Dependency: 7.5.2

[x] 7.6.1 — Build Reset Password desktop layout — New password + confirm fields, strength indicator, expired-token state — Files: /frontend/src/pages/ResetPassword.tsx — Done when: matches design — Dependency: 5.5.2
[x] 7.6.2 — Wire Reset Password to backend — Connect to POST /auth/reset-password, handle token param — Files: /frontend/src/pages/ResetPassword.tsx — Done when: real reset flow works end-to-end — Dependency: 7.6.1, 3.6.2
[x] 7.6.3 — Make Reset Password responsive — Verify at tablet/mobile — Files: /frontend/src/pages/ResetPassword.tsx — Done when: verified at 768px and 375px — Dependency: 7.6.2

[x] 7.7.1 — Build Verify Email desktop layout — Envelope illustration, resend button with 60s countdown, log out link — Files: /frontend/src/pages/VerifyEmail.tsx — Done when: matches design, countdown functions — Dependency: 5.5.1
[x] 7.7.2 — Wire Verify Email to backend — Wire resend button to resend endpoint, poll or handle verification completion redirect — Files: /frontend/src/pages/VerifyEmail.tsx — Done when: resend triggers real email; completing verification redirects to dashboard — Dependency: 7.7.1, 3.9.1
[x] 7.7.3 — Make Verify Email responsive — Verify at tablet/mobile — Files: /frontend/src/pages/VerifyEmail.tsx — Done when: verified at 768px and 375px — Dependency: 7.7.2

[x] 7.8.1 — Build Accept Invite desktop layout — Split-screen (brand panel + form), context card, read-only email, password fields — Files: /frontend/src/pages/AcceptInvite.tsx — Done when: matches design — Dependency: 5.5.2
[x] 7.8.2 — Wire Accept Invite to backend — Connect to POST /auth/accept-invite with token param, handle expired-token state — Files: /frontend/src/pages/AcceptInvite.tsx — Done when: real invite token activates account and logs in — Dependency: 7.8.1, 3.8.1
[x] 7.8.3 — Make Accept Invite responsive — Left brand panel hides on mobile, form full-width — Files: /frontend/src/pages/AcceptInvite.tsx — Done when: verified at 768px and 375px — Dependency: 7.8.2

[x] 7.9.1 — Build Onboarding Wizard desktop layout — 3-step wizard (Add Property, Add Unit, Invite Tenant) with step indicator and skip link — Files: /frontend/src/pages/Onboarding.tsx, /frontend/src/components/onboarding/StepProperty.tsx, /frontend/src/components/onboarding/StepUnit.tsx, /frontend/src/components/onboarding/StepInvite.tsx — Done when: all 3 steps render and navigate correctly — Dependency: 5.5.2, 6.1.1
[x] 7.9.2 — Wire Onboarding to backend — Wire each step to POST /properties, POST /units, invite tenant call — Files: /frontend/src/pages/Onboarding.tsx — Done when: completing wizard creates real property/unit/invite and redirects to dashboard — Dependency: 7.9.1, 4.1.1, 4.2.1, 3.7.2
[x] 7.9.3 — Make Onboarding responsive — Step indicator becomes "Step X of 3" text on mobile — Files: /frontend/src/pages/Onboarding.tsx — Done when: verified at 768px and 375px — Dependency: 7.9.2

[x] 7.10.1 — Build Landlord Dashboard desktop layout — Stat cards row, upcoming leases panel, recent activity panel, open tickets table, empty state — Files: /frontend/src/pages/LandlordDashboard.tsx — Done when: matches Stitch design with static/mock data — Dependency: 5.3.3, 5.9.1
[x] 7.10.2 — Wire Landlord Dashboard to backend — Connect stat cards, panels, table to GET /dashboard/landlord — Files: /frontend/src/pages/LandlordDashboard.tsx, /frontend/src/lib/api/dashboard.ts — Done when: real seeded data renders correctly, loading skeletons show while fetching — Dependency: 7.10.1, 4.11.1, 5.10.2
[x] 7.10.3 — Make Landlord Dashboard responsive — Stat cards 2x2 on tablet, stacked on mobile; sidebar collapses to bottom nav on mobile — Files: /frontend/src/pages/LandlordDashboard.tsx — Done when: verified at 768px and 375px — Dependency: 7.10.2

[x] 7.11.1 — Build Properties List desktop layout — Header with Add Property button, filter/sort bar, property card grid, empty state — Files: /frontend/src/pages/PropertiesList.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.11.2 — Wire Properties List to backend — Connect grid to GET /properties, wire Add Property button to route — Files: /frontend/src/pages/PropertiesList.tsx, /frontend/src/lib/api/properties.ts — Done when: real properties render, empty state shows for new landlord — Dependency: 7.11.1, 4.1.1
[x] 7.11.3 — Make Properties List responsive — Grid 2-col tablet, 1-col mobile; Add Property becomes FAB on mobile — Files: /frontend/src/pages/PropertiesList.tsx — Done when: verified at 768px and 375px — Dependency: 7.11.2

[x] 7.12.1 — Build Add/Edit Property desktop layout — Form with Basic Info, Address, Photo, Danger Zone sections — Files: /frontend/src/pages/PropertyForm.tsx — Done when: matches design for both create and edit modes — Dependency: 5.5.2
[x] 7.12.2 — Wire Add/Edit Property to backend — Connect to POST /properties and PATCH /properties/:id, wire delete with confirmation modal — Files: /frontend/src/pages/PropertyForm.tsx — Done when: create/edit/delete all work against real API — Dependency: 7.12.1, 4.1.1, 4.1.2, 6.2.1
[x] 7.12.3 — Make Add/Edit Property responsive — Single column unchanged, sticky save button becomes bottom bar on mobile — Files: /frontend/src/pages/PropertyForm.tsx — Done when: verified at 768px and 375px — Dependency: 7.12.2

[x] 7.13.1 — Build Property Detail desktop layout — Header banner, stat strip, tabs (Units/Financials/Leads), units table — Files: /frontend/src/pages/PropertyDetail.tsx — Done when: matches design with mock data across all tabs — Dependency: 5.5.5
[x] 7.13.2 — Wire Property Detail to backend — Connect stat strip and Units tab to GET /properties/:id and GET /properties/:id/units — Files: /frontend/src/pages/PropertyDetail.tsx, /frontend/src/lib/api/units.ts — Done when: real data renders in Units tab — Dependency: 7.13.1, 4.1.1, 4.2.1
[x] 7.13.3 — Wire Property Detail Financials tab — Connect to filtered payments for this property's leases — Files: /frontend/src/pages/PropertyDetail.tsx — Done when: real payment rows show — Dependency: 7.13.2, 4.7.1
[x] 7.13.4 — Make Property Detail responsive — Stat strip horizontal scroll on mobile, units table becomes stacked cards, tabs become scroll pills — Files: /frontend/src/pages/PropertyDetail.tsx — Done when: verified at 768px and 375px — Dependency: 7.13.3

[x] 7.14.1 — Build Unit Detail desktop layout — Header with status badge, current lease card, unit specs card, tabs (Lease History/Maintenance History) — Files: /frontend/src/pages/UnitDetail.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.14.2 — Wire Unit Detail to backend — Connect to GET /units/:id, current lease fetch, history tabs — Files: /frontend/src/pages/UnitDetail.tsx, /frontend/src/lib/api/units.ts — Done when: real unit data and history render — Dependency: 7.14.1, 4.2.1, 4.3.2
[x] 7.14.3 — Make Unit Detail responsive — Two-column to single column, tabs to scroll pills — Files: /frontend/src/pages/UnitDetail.tsx — Done when: verified at 768px and 375px — Dependency: 7.14.2

[x] 7.15.1 — Build Leases List desktop layout — Filter bar (status/property/search), table with tenant/unit/rent/dates/status/balance — Files: /frontend/src/pages/LeasesList.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.15.2 — Wire Leases List to backend — Connect table and filters to GET /leases — Files: /frontend/src/pages/LeasesList.tsx, /frontend/src/lib/api/leases.ts — Done when: real leases render, filters work — Dependency: 7.15.1, 4.3.2
[x] 7.15.3 — Make Leases List responsive — Table becomes stacked cards on mobile, filter bar collapses to sheet — Files: /frontend/src/pages/LeasesList.tsx — Done when: verified at 768px and 375px — Dependency: 7.15.2

[x] 7.16.1 — Build Create Lease desktop layout — Unit selector, tenant invite section, lease terms section, late fee toggle section — Files: /frontend/src/pages/CreateLease.tsx — Done when: matches design — Dependency: 5.5.2
[x] 7.16.2 — Wire Create Lease to backend — Connect form to POST /leases, handle unitId query param pre-fill, handle duplicate-active-lease error — Files: /frontend/src/pages/CreateLease.tsx — Done when: real lease creation works and sends tenant invite — Dependency: 7.16.1, 4.3.1
[x] 7.16.3 — Make Create Lease responsive — Single column form unchanged, sticky submit becomes bottom bar on mobile — Files: /frontend/src/pages/CreateLease.tsx — Done when: verified at 768px and 375px — Dependency: 7.16.2

[x] 7.17.1 — Build Lease Detail desktop layout — Header, Lease Terms card, Document card, Payment Ledger table with Record Payment button — Files: /frontend/src/pages/LeaseDetail.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.17.2 — Wire Lease Detail to backend — Connect to GET /leases/:id, payment ledger to GET /leases/:leaseId/payments — Files: /frontend/src/pages/LeaseDetail.tsx, /frontend/src/lib/api/leases.ts — Done when: real lease and ledger render — Dependency: 7.17.1, 4.3.2, 4.7.1
[x] 7.17.3 — Wire Terminate/Renew actions — Wire "..." menu actions to POST /leases/:id/terminate and /renew with confirmation modals — Files: /frontend/src/pages/LeaseDetail.tsx — Done when: both actions work against real API — Dependency: 7.17.2, 4.3.4, 4.3.5, 6.2.1
[x] 7.17.4 — Make Lease Detail responsive — Two-column to single column, ledger table to stacked list — Files: /frontend/src/pages/LeaseDetail.tsx — Done when: verified at 768px and 375px — Dependency: 7.17.3

[x] 7.18.1 — Build Record Manual Payment modal desktop layout — Amount, method, type, date, notes fields inside AnimatedModal — Files: /frontend/src/components/modals/RecordPaymentModal.tsx — Done when: matches design — Dependency: 6.2.1
[x] 7.18.2 — Wire Record Payment modal to backend — Connect submit to POST /leases/:leaseId/payments/manual, refresh ledger on success — Files: /frontend/src/components/modals/RecordPaymentModal.tsx — Done when: real payment recorded and ledger updates without page reload — Dependency: 7.18.1, 4.7.1, 7.17.2
[x] 7.18.3 — Make Record Payment modal responsive — Becomes full-screen bottom sheet on mobile — Files: /frontend/src/components/modals/RecordPaymentModal.tsx — Done when: verified at 375px — Dependency: 7.18.2

[x] 7.19.1 — Build Payments Overview desktop layout — Filter bar, stat row (collected/overdue/expected), transaction table, export button — Files: /frontend/src/pages/PaymentsOverview.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.19.2 — Wire Payments Overview to backend — Connect to GET /payments/summary and payment list endpoint, wire export to GET /payments/export — Files: /frontend/src/pages/PaymentsOverview.tsx, /frontend/src/lib/api/payments.ts — Done when: real data renders, CSV downloads correctly — Dependency: 7.19.1, 4.7.3, 4.15.1
[x] 7.19.3 — Make Payments Overview responsive — Table to stacked cards, filter bar to bottom sheet — Files: /frontend/src/pages/PaymentsOverview.tsx — Done when: verified at 768px and 375px — Dependency: 7.19.2

[x] 7.20.1 — Build Maintenance Queue desktop layout — Filter bar, table (title/unit/tenant/priority/status/date), stats cards row — Files: /frontend/src/pages/MaintenanceQueue.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.20.2 — Wire Maintenance Queue to backend — Connect table to GET /maintenance-requests with filters — Files: /frontend/src/pages/MaintenanceQueue.tsx, /frontend/src/lib/api/maintenance.ts — Done when: real tickets render, filters work — Dependency: 7.20.1, 4.9.1
[x] 7.20.3 — Make Maintenance Queue responsive — Table to stacked cards with prominent badges — Files: /frontend/src/pages/MaintenanceQueue.tsx — Done when: verified at 768px and 375px — Dependency: 7.20.2

[x] 7.21.1 — Build Maintenance Detail (Landlord/PM) desktop layout — Description, photo gallery, comment thread, status/assign sidebar — Files: /frontend/src/pages/MaintenanceDetailLandlord.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.21.2 — Wire Maintenance Detail status/comments to backend — Connect status dropdown to PATCH /maintenance-requests/:id/status, comment box to POST comments — Files: /frontend/src/pages/MaintenanceDetailLandlord.tsx — Done when: real status change and comment post work, triggers tenant notification — Dependency: 7.21.1, 4.9.2, 4.9.3, 4.10.1
[x] 7.21.3 — Make Maintenance Detail responsive — Sidebar moves below content, photo gallery becomes horizontal scroll, comment input sticky bottom — Files: /frontend/src/pages/MaintenanceDetailLandlord.tsx — Done when: verified at 768px and 375px — Dependency: 7.21.2

[x] 7.22.1 — Build Tenant Directory desktop layout — Search bar, table (avatar/name/unit/status/balance/contact) — Files: /frontend/src/pages/TenantDirectory.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.22.2 — Wire Tenant Directory to backend — Connect to GET /tenants with search param — Files: /frontend/src/pages/TenantDirectory.tsx, /frontend/src/lib/api/tenants.ts — Done when: real tenants render, search filters correctly — Dependency: 7.22.1, 4.12.1
[x] 7.22.3 — Make Tenant Directory responsive — Table to stacked cards with avatar/name/unit/balance — Files: /frontend/src/pages/TenantDirectory.tsx — Done when: verified at 768px and 375px — Dependency: 7.22.2

[x] 7.23.1 — Build Tenant Detail desktop layout — Header, current lease card, contact card, payment/maintenance history tabs — Files: /frontend/src/pages/TenantDetail.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.23.2 — Wire Tenant Detail to backend — Connect to tenant lease fetch and payment/maintenance history — Files: /frontend/src/pages/TenantDetail.tsx — Done when: real data renders in both tabs — Dependency: 7.23.1, 4.3.2, 4.7.1, 4.9.1
[x] 7.23.3 — Make Tenant Detail responsive — Two-column to single column, tabs to scroll pills — Files: /frontend/src/pages/TenantDetail.tsx — Done when: verified at 768px and 375px — Dependency: 7.23.2

[x] 7.24.1 — Build Team desktop layout — Header with Invite Manager button, table (name/email/properties/status) — Files: /frontend/src/pages/Team.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[x] 7.24.2 — Build Invite Manager modal — Name, email, multi-select property checklist inside AnimatedModal — Files: /frontend/src/components/modals/InviteManagerModal.tsx — Done when: matches design — Dependency: 6.2.1
[x] 7.24.3 — Wire Team page to backend — Connect table to team list endpoint, wire invite modal to POST /properties/:id/invite-manager, wire revoke action — Files: /frontend/src/pages/Team.tsx, /frontend/src/components/modals/InviteManagerModal.tsx — Done when: real invite creates pending row, revoke works — Dependency: 7.24.1, 7.24.2, 4.13.1, 3.7.1
[x] 7.24.4 — Make Team page responsive — Table to stacked cards, modal to full-screen sheet — Files: /frontend/src/pages/Team.tsx, /frontend/src/components/modals/InviteManagerModal.tsx — Done when: verified at 768px and 375px — Dependency: 7.24.3

[x] 7.25.1 — Build Reports desktop layout — Date range picker, stat cards, income-by-property chart, income trend chart, export button — Files: /frontend/src/pages/Reports.tsx — Done when: matches design with mock/chart data (recharts) — Dependency: 5.5.5, 1.7.1
[x] 7.25.2 — Wire Reports to backend — Connect stat cards and charts to GET /reports — Files: /frontend/src/pages/Reports.tsx, /frontend/src/lib/api/reports.ts — Done when: real aggregate data renders in charts — Dependency: 7.25.1, 4.14.1
[x] 7.25.3 — Make Reports responsive — Charts stack vertically, stat cards to 2x2 then 1-col — Files: /frontend/src/pages/Reports.tsx — Done when: verified at 768px and 375px — Dependency: 7.25.2

[x] 7.26.1 — Build Account Settings desktop layout — Left sub-nav (Account/Notifications/Security), avatar section, profile form, change password form — Files: /frontend/src/pages/AccountSettings.tsx — Done when: matches design — Dependency: 5.5.2
[x] 7.26.2 — Wire Account Settings to backend — Connect profile form to PATCH user endpoint, wire change password — Files: /frontend/src/pages/AccountSettings.tsx — Done when: real profile update persists and reflects on reload — Dependency: 7.26.1, 3.5.1
[ ] 7.26.3 — Make Account Settings responsive — Left sub-nav becomes horizontal tab bar — Files: /frontend/src/pages/AccountSettings.tsx — Done when: verified at 768px and 375px — Dependency: 7.26.2

[ ] 7.27.1 — Build Notification Settings desktop layout — Master email toggle, grouped category toggles — Files: /frontend/src/pages/NotificationSettings.tsx — Done when: matches design — Dependency: 5.5.1
[ ] 7.27.2 — Wire Notification Settings to backend — Connect toggles to user preference update endpoint — Files: /frontend/src/pages/NotificationSettings.tsx — Done when: toggling persists preference — Dependency: 7.27.1, 3.5.1
[ ] 7.27.3 — Make Notification Settings responsive — Toggle rows remain single column, touch targets sized for mobile — Files: /frontend/src/pages/NotificationSettings.tsx — Done when: verified at 768px and 375px — Dependency: 7.27.2

[ ] 7.28.1 — Build Notifications Panel dropdown — Bell-anchored dropdown with notification rows, mark-all-as-read link — Files: /frontend/src/components/layout/NotificationsPanel.tsx — Done when: matches design, opens/closes from TopNavBar bell — Dependency: 5.3.2, 5.5.1
[ ] 7.28.2 — Wire Notifications Panel to backend — Connect to GET /notifications, wire mark-read/mark-all-read — Files: /frontend/src/components/layout/NotificationsPanel.tsx, /frontend/src/lib/api/notifications.ts — Done when: real notifications render, marking read updates badge count — Dependency: 7.28.1, 4.10.2
[ ] 7.28.3 — Make Notifications Panel responsive — Full-screen panel instead of dropdown on mobile — Files: /frontend/src/components/layout/NotificationsPanel.tsx — Done when: verified at 375px — Dependency: 7.28.2

[ ] 7.29.1 — Build Tenant Dashboard desktop layout — Balance card, lease summary card, maintenance card, recent activity list — Files: /frontend/src/pages/TenantDashboard.tsx — Done when: matches design with mock data — Dependency: 5.4.3
[ ] 7.29.2 — Wire Tenant Dashboard to backend — Connect to GET /dashboard/tenant — Files: /frontend/src/pages/TenantDashboard.tsx — Done when: real balance/lease/ticket data renders — Dependency: 7.29.1, 4.11.2
[ ] 7.29.3 — Make Tenant Dashboard responsive — Desktop 2-col grid, mobile full-width stacked cards with bottom tab bar visible — Files: /frontend/src/pages/TenantDashboard.tsx — Done when: verified at 768px and 375px — Dependency: 7.29.2

[ ] 7.30.1 — Build Tenant Lease View desktop layout — Lease terms card, document card, landlord contact card — Files: /frontend/src/pages/TenantLeaseView.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.30.2 — Wire Tenant Lease View to backend — Connect to tenant's own lease fetch, wire PDF download button — Files: /frontend/src/pages/TenantLeaseView.tsx — Done when: real lease data and downloadable PDF work — Dependency: 7.30.1, 4.3.2, 4.17.2
[ ] 7.30.3 — Make Tenant Lease View responsive — Already mobile-first, verify desktop max-width centering — Files: /frontend/src/pages/TenantLeaseView.tsx — Done when: verified at 768px and 375px — Dependency: 7.30.2

[ ] 7.31.1 — Build Lease Signature desktop layout (V2) — Lease summary, disclaimer, signature canvas, clear/submit buttons — Files: /frontend/src/pages/LeaseSignature.tsx — Done when: canvas draws correctly with mouse — Dependency: 5.5.1
[ ] 7.31.2 — Wire Lease Signature to backend (V2) — Connect submit to POST /leases/:id/sign with captured signature image, timestamp, IP — Files: /frontend/src/pages/LeaseSignature.tsx — Done when: real signature saved and lease shows signed status — Dependency: 7.31.1, 2.8.3
[ ] 7.31.3 — Make Lease Signature responsive (V2) — Canvas resizes to viewport, touch drawing works on mobile — Files: /frontend/src/pages/LeaseSignature.tsx — Done when: verified drawing works at 375px touch — Dependency: 7.31.2

[ ] 7.32.1 — Build Tenant Payments desktop layout — Balance card, payment history list with receipt links — Files: /frontend/src/pages/TenantPayments.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.32.2 — Wire Tenant Payments to backend — Connect to tenant's payment history endpoint — Files: /frontend/src/pages/TenantPayments.tsx — Done when: real payment history renders — Dependency: 7.32.1, 4.7.1
[ ] 7.32.3 — Make Tenant Payments responsive — Already mobile-first, verify desktop max-width — Files: /frontend/src/pages/TenantPayments.tsx — Done when: verified at 768px and 375px — Dependency: 7.32.2

[ ] 7.33.1 — Build Make a Payment desktop layout — Amount summary, payment method tabs, Stripe Elements mount point, pay button — Files: /frontend/src/pages/MakePayment.tsx — Done when: matches design, Stripe Elements renders in test mode — Dependency: 5.5.1, 0.5.1
[ ] 7.33.2 — Wire Make a Payment to backend — Connect to POST /leases/:leaseId/payments/stripe-intent, confirm payment via Stripe.js, handle success/failure states — Files: /frontend/src/pages/MakePayment.tsx — Done when: real test-mode Stripe payment completes and redirects to success — Dependency: 7.33.1, 4.7.2
[ ] 7.33.3 — Make Make a Payment responsive — Stripe Elements auto-adapts, verify layout at all sizes — Files: /frontend/src/pages/MakePayment.tsx — Done when: verified at 768px and 375px — Dependency: 7.33.2

[ ] 7.34.1 — Build Payment Success desktop layout — Success icon, transaction summary, View Receipt / Back to Payments buttons — Files: /frontend/src/pages/PaymentSuccess.tsx — Done when: matches design — Dependency: 5.5.1
[ ] 7.34.2 — Make Payment Success responsive — Verify centered card at all sizes — Files: /frontend/src/pages/PaymentSuccess.tsx — Done when: verified at 768px and 375px — Dependency: 7.34.1

[ ] 7.35.1 — Build Tenant Maintenance List desktop layout — Header with New Request button, ticket cards list — Files: /frontend/src/pages/TenantMaintenanceList.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.35.2 — Wire Tenant Maintenance List to backend — Connect to tenant's own maintenance requests — Files: /frontend/src/pages/TenantMaintenanceList.tsx — Done when: real tickets render — Dependency: 7.35.1, 4.9.1
[ ] 7.35.3 — Make Tenant Maintenance List responsive — Already mobile-first stacked list, verify desktop centering — Files: /frontend/src/pages/TenantMaintenanceList.tsx — Done when: verified at 768px and 375px — Dependency: 7.35.2

[ ] 7.36.1 — Build Submit Maintenance Request desktop layout — Title, description, priority chip selector, photo upload — Files: /frontend/src/pages/SubmitMaintenanceRequest.tsx — Done when: matches design — Dependency: 5.5.2
[ ] 7.36.2 — Wire Submit Maintenance Request to backend — Connect to POST /maintenance-requests + photo upload via signed URL — Files: /frontend/src/pages/SubmitMaintenanceRequest.tsx — Done when: real ticket created with attached photos, landlord notified — Dependency: 7.36.1, 4.9.1, 4.16.2
[ ] 7.36.3 — Make Submit Maintenance Request responsive — Native camera capture on mobile, form stays single column — Files: /frontend/src/pages/SubmitMaintenanceRequest.tsx — Done when: verified at 768px and 375px — Dependency: 7.36.2

[ ] 7.37.1 — Build Maintenance Detail (Tenant) desktop layout — Status progress bar, description, photos, comment thread — Files: /frontend/src/pages/MaintenanceDetailTenant.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.37.2 — Wire Maintenance Detail (Tenant) to backend — Connect to ticket fetch and comment posting — Files: /frontend/src/pages/MaintenanceDetailTenant.tsx — Done when: real ticket and comments render, posting works — Dependency: 7.37.1, 4.9.1, 4.9.3
[ ] 7.37.3 — Make Maintenance Detail (Tenant) responsive — Comment input sticky bottom — Files: /frontend/src/pages/MaintenanceDetailTenant.tsx — Done when: verified at 768px and 375px — Dependency: 7.37.2

[ ] 7.38.1 — Build Tenant Account Settings desktop layout — Profile fields, emergency contact section, notification toggle, logout — Files: /frontend/src/pages/TenantAccountSettings.tsx — Done when: matches design — Dependency: 5.5.2
[ ] 7.38.2 — Wire Tenant Account Settings to backend — Connect to profile update endpoint — Files: /frontend/src/pages/TenantAccountSettings.tsx — Done when: real update persists — Dependency: 7.38.1, 3.5.1
[ ] 7.38.3 — Make Tenant Account Settings responsive — Already mobile-first, verify desktop max-width — Files: /frontend/src/pages/TenantAccountSettings.tsx — Done when: verified at 768px and 375px — Dependency: 7.38.2

[ ] 7.39.1 — Build Messages/Inbox desktop layout (V2) — Thread list with unread indicators — Files: /frontend/src/pages/MessagesInbox.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.39.2 — Wire Messages/Inbox to backend (V2) — Connect to GET /leases/:leaseId/messages list per thread — Files: /frontend/src/pages/MessagesInbox.tsx — Done when: real threads render — Dependency: 7.39.1, 4.20.5
[ ] 7.39.3 — Make Messages/Inbox responsive (V2) — Full-screen list on mobile, optional split-pane desktop — Files: /frontend/src/pages/MessagesInbox.tsx — Done when: verified at 768px and 375px — Dependency: 7.39.2

[ ] 7.40.1 — Build Message Thread desktop layout (V2) — Header, message bubbles, input bar — Files: /frontend/src/pages/MessageThread.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.40.2 — Wire Message Thread to backend (V2) — Connect to send/list messages — Files: /frontend/src/pages/MessageThread.tsx — Done when: real messages send and display — Dependency: 7.40.1, 4.20.5
[ ] 7.40.3 — Make Message Thread responsive (V2) — Full-screen on mobile with back button, input respects keyboard safe-area — Files: /frontend/src/pages/MessageThread.tsx — Done when: verified at 375px — Dependency: 7.40.2

[ ] 7.41.1 — Build Create/Edit Listing desktop layout (V2) — Description, photo upload, publish toggle, live preview panel — Files: /frontend/src/pages/EditListing.tsx — Done when: matches design — Dependency: 5.5.2
[ ] 7.41.2 — Wire Create/Edit Listing to backend (V2) — Connect to listing CRUD + publish/unpublish endpoints — Files: /frontend/src/pages/EditListing.tsx — Done when: real listing publishes and generates public link — Dependency: 7.41.1, 4.20.1
[ ] 7.41.3 — Make Create/Edit Listing responsive (V2) — Preview collapses to tab toggle on mobile — Files: /frontend/src/pages/EditListing.tsx — Done when: verified at 768px and 375px — Dependency: 7.41.2

[ ] 7.42.1 — Build Public Listing Page desktop layout (V2) — Photo carousel, listing details, lead capture form — Files: /frontend/src/pages/PublicListing.tsx — Done when: matches design with mock data — Dependency: 5.5.2
[ ] 7.42.2 — Wire Public Listing Page to backend (V2) — Connect to GET /public/listings/:id and POST leads (no auth) — Files: /frontend/src/pages/PublicListing.tsx — Done when: real listing renders, lead submission works — Dependency: 7.42.1, 4.20.2
[ ] 7.42.3 — Make Public Listing Page responsive (V2) — Already mobile-first, verify carousel swipe — Files: /frontend/src/pages/PublicListing.tsx — Done when: verified at 768px and 375px — Dependency: 7.42.2

[ ] 7.43.1 — Build Listing Leads desktop layout (V2) — Lead rows grouped by unit, convert-to-application action — Files: /frontend/src/pages/ListingLeads.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.43.2 — Wire Listing Leads to backend (V2) — Connect to GET /listings/:id/leads — Files: /frontend/src/pages/ListingLeads.tsx — Done when: real leads render — Dependency: 7.43.1, 4.20.2
[ ] 7.43.3 — Make Listing Leads responsive (V2) — Table to stacked cards — Files: /frontend/src/pages/ListingLeads.tsx — Done when: verified at 768px and 375px — Dependency: 7.43.2

[ ] 7.44.1 — Build Rental Application Form desktop layout (V2) — Multi-section form with repeatable references — Files: /frontend/src/pages/RentalApplication.tsx — Done when: matches design — Dependency: 5.5.2
[ ] 7.44.2 — Wire Rental Application Form to backend (V2) — Connect to POST /public/apply/:token — Files: /frontend/src/pages/RentalApplication.tsx — Done when: real application submitted with tokenized link — Dependency: 7.44.1, 4.20.3
[ ] 7.44.3 — Make Rental Application Form responsive (V2) — Single column at all sizes, reference fields full-width — Files: /frontend/src/pages/RentalApplication.tsx — Done when: verified at 768px and 375px — Dependency: 7.44.2

[ ] 7.45.1 — Build Applications Dashboard desktop layout (V2) — Filter pills, stat cards, applications table — Files: /frontend/src/pages/ApplicationsDashboard.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.45.2 — Wire Applications Dashboard to backend (V2) — Connect to GET /applications — Files: /frontend/src/pages/ApplicationsDashboard.tsx — Done when: real applications render, filters work — Dependency: 7.45.1, 4.20.3
[ ] 7.45.3 — Make Applications Dashboard responsive (V2) — Table to stacked cards — Files: /frontend/src/pages/ApplicationsDashboard.tsx — Done when: verified at 768px and 375px — Dependency: 7.45.2

[ ] 7.46.1 — Build Application Detail desktop layout (V2) — Personal/employment/references sections, notes, approve/reject/convert actions — Files: /frontend/src/pages/ApplicationDetail.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.46.2 — Wire Application Detail to backend (V2) — Connect to application fetch, status update, convert-to-lease — Files: /frontend/src/pages/ApplicationDetail.tsx — Done when: approve/reject/convert all work against real API — Dependency: 7.46.1, 4.20.3
[ ] 7.46.3 — Make Application Detail responsive (V2) — Action buttons stack full-width on mobile — Files: /frontend/src/pages/ApplicationDetail.tsx — Done when: verified at 768px and 375px — Dependency: 7.46.2

[ ] 7.47.1 — Build Vendor Directory desktop layout (V2) — Header with Add Vendor button, table (name/trade/phone/notes) — Files: /frontend/src/pages/VendorDirectory.tsx — Done when: matches design with mock data — Dependency: 5.5.5
[ ] 7.47.2 — Wire Vendor Directory to backend (V2) — Connect table and Add Vendor modal to vendor CRUD endpoints — Files: /frontend/src/pages/VendorDirectory.tsx, /frontend/src/components/modals/AddVendorModal.tsx — Done when: real vendor created/listed/edited — Dependency: 7.47.1, 4.20.4, 6.2.1
[ ] 7.47.3 — Make Vendor Directory responsive (V2) — Table to stacked cards, modal to full-screen sheet — Files: /frontend/src/pages/VendorDirectory.tsx — Done when: verified at 768px and 375px — Dependency: 7.47.2

[ ] 7.48.1 — Dark mode QA pass — Toggle dark mode on every built screen from 7.1–7.47, note and fix any contrast/legibility issues — Files: various (fixes across component/page files as found) — Done when: every screen readable and visually correct in dark mode at desktop and mobile — Dependency: 7.1.2–7.47.3 (all screens built), 5.6.2

PHASE 8: AI FEATURE INTEGRATION — SKIPPED (no AI features in project scope)

PHASE 9: CONNECT FRONTEND TO BACKEND

[ ] 9.1.1 — Build properties.ts API client module — Typed functions: list, get, create, update, delete, archive — Files: /frontend/src/lib/api/properties.ts — Done when: each function typed and callable, tested against live backend — Dependency: 4.1.1–4.1.3, 5.10.2
[ ] 9.1.2 — Build units.ts API client module — Typed functions: list, get, create, update, delete — Files: /frontend/src/lib/api/units.ts — Done when: tested against live backend — Dependency: 4.2.1, 5.10.2
[ ] 9.1.3 — Build leases.ts API client module — Typed functions: list, get, create, update, terminate, renew, sign — Files: /frontend/src/lib/api/leases.ts — Done when: tested against live backend — Dependency: 4.3.1–4.3.5, 5.10.2
[ ] 9.1.4 — Build payments.ts API client module — Typed functions: list, manual create, stripe intent, refund, summary, export — Files: /frontend/src/lib/api/payments.ts — Done when: tested against live backend — Dependency: 4.7.1–4.7.4, 5.10.2
[ ] 9.1.5 — Build maintenance.ts API client module — Typed functions: list, create, status update, assign, comment, photo — Files: /frontend/src/lib/api/maintenance.ts — Done when: tested against live backend — Dependency: 4.9.1–4.9.3, 5.10.2
[ ] 9.1.6 — Build notifications.ts API client module — Typed functions: list, mark-read, mark-all — Files: /frontend/src/lib/api/notifications.ts — Done when: tested against live backend — Dependency: 4.10.2, 5.10.2
[ ] 9.2.1 — Build useProperties/useProperty React Query hooks — Files: /frontend/src/hooks/queries/useProperties.ts — Done when: hook returns cached, refetchable data in a test page — Dependency: 9.1.1, 5.10.1
[ ] 9.2.2 — Build useUnits/useUnit hooks — Files: /frontend/src/hooks/queries/useUnits.ts — Done when: verified in test page — Dependency: 9.1.2
[ ] 9.2.3 — Build useLeases/useLease hooks — Files: /frontend/src/hooks/queries/useLeases.ts — Done when: verified in test page — Dependency: 9.1.3
[ ] 9.2.4 — Build usePayments hook — Files: /frontend/src/hooks/queries/usePayments.ts — Done when: verified in test page — Dependency: 9.1.4
[ ] 9.2.5 — Build useMaintenanceRequests hook — Files: /frontend/src/hooks/queries/useMaintenance.ts — Done when: verified in test page — Dependency: 9.1.5
[ ] 9.3.1 — Wire Create Property mutation — Replace stub with useMutation calling properties.create, invalidate list query on success — Files: /frontend/src/pages/PropertyForm.tsx — Done when: creating a property updates Properties List without manual refresh — Dependency: 9.2.1, 7.12.2
[ ] 9.3.2 — Wire Create Lease mutation — Replace stub with useMutation calling leases.create — Files: /frontend/src/pages/CreateLease.tsx — Done when: creating a lease updates Leases List without manual refresh — Dependency: 9.2.3, 7.16.2
[ ] 9.3.3 — Wire Record Payment mutation — Replace stub with useMutation calling payments.manualCreate, invalidate ledger query — Files: /frontend/src/components/modals/RecordPaymentModal.tsx — Done when: recording a payment updates Lease Detail ledger instantly — Dependency: 9.2.4, 7.18.2
[ ] 9.3.4 — Wire Submit Maintenance mutation — Replace stub with useMutation calling maintenance.create — Files: /frontend/src/pages/SubmitMaintenanceRequest.tsx — Done when: new ticket appears in Tenant Maintenance List instantly — Dependency: 9.2.5, 7.36.2
[ ] 9.4.1 — Wire Stripe Elements to payment intent — Confirm Stripe Elements uses client_secret from payments.stripeIntent mutation — Files: /frontend/src/pages/MakePayment.tsx — Done when: real test payment completes end-to-end — Dependency: 9.1.4, 7.33.2
[ ] 9.5.1 — Wire property photo upload flow — Connect PropertyForm photo dropzone to signed-URL upload service — Files: /frontend/src/pages/PropertyForm.tsx, /frontend/src/lib/api/uploads.ts — Done when: uploaded photo persists and displays on Properties List card — Dependency: 4.16.2, 7.12.2
[ ] 9.5.2 — Wire maintenance photo upload flow — Connect SubmitMaintenanceRequest photo upload to signed-URL service — Files: /frontend/src/pages/SubmitMaintenanceRequest.tsx — Done when: uploaded photo displays in Maintenance Detail gallery — Dependency: 4.16.2, 7.36.2
[ ] 9.5.3 — Wire lease document download — Connect "Download Lease PDF" buttons (Lease Detail, Tenant Lease View) to real document URL — Files: /frontend/src/pages/LeaseDetail.tsx, /frontend/src/pages/TenantLeaseView.tsx — Done when: clicking downloads a real generated PDF — Dependency: 4.17.2, 7.17.2, 7.30.2
[ ] 9.6.1 — Wire Landlord Dashboard stat cards to live aggregation — Confirm real numbers match seeded/live data — Files: /frontend/src/pages/LandlordDashboard.tsx — Done when: manually verified numbers are accurate — Dependency: 7.10.2
[ ] 9.6.2 — Wire Tenant Dashboard to live aggregation — Confirm real balance/lease numbers accurate — Files: /frontend/src/pages/TenantDashboard.tsx — Done when: manually verified — Dependency: 7.29.2
[ ] 9.7.1 — Wire notification bell polling — Poll GET /notifications every 30s for unread count badge — Files: /frontend/src/components/layout/TopNavBar.tsx — Done when: badge count updates within 30s of a new notification being created server-side — Dependency: 7.28.2
[ ] 9.8.1 — Run full end-to-end smoke test — Manually execute: signup → onboarding → create property/unit/lease → tenant accepts invite → pays rent → submits ticket → landlord resolves ticket — Files: none (manual test, log results in /docs/E2E_SMOKE_TEST.md) — Done when: every step in the chain completes without error — Dependency: all of Phase 9 above

PHASE 10: THIRD-PARTY INTEGRATIONS

[ ] 10.1.1 — Configure Stripe env key switching — Add STRIPE*SECRET_KEY/STRIPE_PUBLISHABLE_KEY env vars for test vs live, document switch procedure — Files: /backend/.env.example, /frontend/.env.example, /docs/STRIPE_KEYS.md — Done when: switching NODE_ENV correctly loads test vs live keys — Dependency: 4.7.2
[ ] 10.1.2 — Verify Stripe webhook signature check — Confirm webhook handler rejects requests with invalid signature — Files: /backend/src/controllers/webhookController.ts — Done when: manual test with wrong signature returns 400 — Dependency: 4.8.1
[ ] 10.1.3 — Test ACH payment flow — Verify Stripe ACH payment method works end-to-end in test mode — Files: /frontend/src/pages/MakePayment.tsx — Done when: test ACH payment completes and webhook updates ledger — Dependency: 10.1.1, 9.4.1
[ ] 10.2.1 — Build tenant invite email template — Files: /backend/src/emails/templates/tenantInvite.tsx (React Email or HTML string) — Done when: test send renders correctly in inbox — Dependency: 0.6.1
[ ] 10.2.2 — Build payment confirmation/receipt email template — Files: /backend/src/emails/templates/paymentReceipt.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.3 — Build payment received (landlord) email template — Files: /backend/src/emails/templates/paymentReceivedLandlord.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.4 — Build rent due reminder email template — Files: /backend/src/emails/templates/rentDueReminder.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.5 — Build rent overdue alert email template — Files: /backend/src/emails/templates/rentOverdueAlert.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.6 — Build late fee applied email template — Files: /backend/src/emails/templates/lateFeeApplied.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.7 — Build new maintenance request email template — Files: /backend/src/emails/templates/newMaintenanceRequest.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.8 — Build maintenance status update email template — Files: /backend/src/emails/templates/maintenanceStatusUpdate.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.9 — Build lease expiring soon email template — Files: /backend/src/emails/templates/leaseExpiringSoon.tsx — Done when: test send renders correctly — Dependency: 10.2.1
[ ] 10.2.10 — Wire all email templates into their trigger points — Connect each template to the relevant controller/job (invite, payment, maintenance, lease jobs) — Files: /backend/src/controllers/*.ts, /backend/src/jobs/\_.ts — Done when: triggering each real action sends the correct email — Dependency: 10.2.2–10.2.9
[ ] 10.3.1 — Verify Resend sending domain — Add DNS records for custom domain in Resend dashboard, verify status — Files: none (DNS/dashboard config) — Done when: Resend dashboard shows domain "Verified" — Dependency: 0.6.1
[ ] 10.4.1 — Enforce private storage buckets — Confirm all Supabase Storage buckets (lease-docs, maintenance-photos, property-photos) set to private — Files: none (Supabase dashboard config) — Done when: unauthenticated fetch of a file URL returns 403 — Dependency: 4.16.1
[ ] 10.4.2 — Test signed URL expiration — Verify signed URLs expire after configured window and reject stale requests — Files: /backend/src/services/storageService.ts — Done when: manual test with expired URL returns 403 — Dependency: 10.4.1
[ ] 10.5.1 — Set up Supabase Realtime channel for notifications (V2) — Subscribe frontend to notifications table changes via Supabase Realtime — Files: /frontend/src/hooks/useRealtimeNotifications.ts — Done when: creating a notification server-side pushes it to an open client instantly — Dependency: 7.28.2
[ ] 10.5.2 — Set up Supabase Realtime channel for maintenance comments (V2) — Subscribe to maintenance_comments table changes for a given ticket — Files: /frontend/src/hooks/useRealtimeComments.ts — Done when: a new comment appears live without refresh in an open ticket view — Dependency: 7.21.2, 7.37.2
[ ] 10.5.3 — Add polling fallback for Realtime — If WebSocket connection drops, fall back to 15s polling — Files: /frontend/src/hooks/useRealtimeNotifications.ts, /frontend/src/hooks/useRealtimeComments.ts — Done when: manually killing the socket connection triggers polling within 15s — Dependency: 10.5.1, 10.5.2

PHASE 11: SAAS PAYMENTS AND BILLING — SKIPPED (not a SaaS billing product)

PHASE 12: ERROR HANDLING, LOADING STATES, EDGE CASES

[ ] 12.1.1 — Add empty state to Properties List — "No properties yet" illustration + Add Property CTA — Files: /frontend/src/pages/PropertiesList.tsx — Done when: new landlord account with 0 properties shows empty state, not blank — Dependency: 7.11.2
[ ] 12.1.2 — Add empty state to Units tab — "No units added yet" + Add Unit CTA — Files: /frontend/src/pages/PropertyDetail.tsx — Done when: verified on property with 0 units — Dependency: 7.13.2
[ ] 12.1.3 — Add empty state to Leases List — "No leases yet" + Create Lease CTA — Files: /frontend/src/pages/LeasesList.tsx — Done when: verified with 0 leases — Dependency: 7.15.2
[ ] 12.1.4 — Add empty state to Payments Overview — "No payments recorded yet" — Files: /frontend/src/pages/PaymentsOverview.tsx — Done when: verified with 0 payments — Dependency: 7.19.2
[ ] 12.1.5 — Add empty state to Maintenance Queue — "No maintenance requests" illustration — Files: /frontend/src/pages/MaintenanceQueue.tsx — Done when: verified with 0 tickets — Dependency: 7.20.2
[ ] 12.1.6 — Add empty state to Tenant Directory — "No tenants yet" — Files: /frontend/src/pages/TenantDirectory.tsx — Done when: verified with 0 tenants — Dependency: 7.22.2
[ ] 12.1.7 — Add empty states to V2 lists (Applications, Vendors, Messages) — "No X yet" per screen — Files: /frontend/src/pages/ApplicationsDashboard.tsx, /frontend/src/pages/VendorDirectory.tsx, /frontend/src/pages/MessagesInbox.tsx — Done when: all three verified empty — Dependency: 7.45.2, 7.47.2, 7.39.2
[ ] 12.2.1 — Add skeleton loaders to Landlord Dashboard — Replace loading gaps with SkeletonCard/SkeletonRow while fetching — Files: /frontend/src/pages/LandlordDashboard.tsx — Done when: throttled network shows skeletons, not blank/flash — Dependency: 7.10.2, 5.9.1
[ ] 12.2.2 — Add skeleton loaders to all list screens — Properties, Leases, Payments, Maintenance, Tenants tables/grids — Files: /frontend/src/pages/PropertiesList.tsx, /frontend/src/pages/LeasesList.tsx, /frontend/src/pages/PaymentsOverview.tsx, /frontend/src/pages/MaintenanceQueue.tsx, /frontend/src/pages/TenantDirectory.tsx — Done when: throttled network shows skeletons on each — Dependency: 5.9.1
[ ] 12.3.1 — Mirror Zod schemas client-side for auth forms — Add matching validation schemas for Signup/Login/ResetPassword — Files: /frontend/src/lib/validation/authSchemas.ts — Done when: invalid input shows inline error before hitting API — Dependency: 7.3.2, 7.4.2, 7.6.2
[ ] 12.3.2 — Mirror Zod schemas client-side for Property/Unit/Lease forms — Files: /frontend/src/lib/validation/propertySchemas.ts, /frontend/src/lib/validation/leaseSchemas.ts — Done when: invalid input (e.g., end date before start date) shows inline error — Dependency: 7.12.2, 7.16.2
[ ] 12.4.1 — Add confirmation modal to Delete Property — Reuse Modal, wire to delete mutation only on confirm — Files: /frontend/src/pages/PropertyForm.tsx — Done when: delete button always requires confirm click — Dependency: 7.12.2, 5.5.3
[ ] 12.4.2 — Add confirmation modal to Delete Unit — Files: /frontend/src/pages/PropertyDetail.tsx — Done when: delete requires confirm — Dependency: 7.13.2
[ ] 12.4.3 — Add confirmation modal to Terminate Lease — Files: /frontend/src/pages/LeaseDetail.tsx — Done when: terminate requires confirm with reason field — Dependency: 7.17.3
[ ] 12.4.4 — Add confirmation modal to Revoke PM Access — Files: /frontend/src/pages/Team.tsx — Done when: revoke requires confirm — Dependency: 7.24.3
[ ] 12.4.5 — Add confirmation modal to Close Maintenance Ticket — Files: /frontend/src/pages/MaintenanceDetailLandlord.tsx — Done when: close requires confirm — Dependency: 7.21.2
[ ] 12.5.1 — Add toast feedback to all create/update/delete mutations — Audit every mutation across Phase 7/9 pages, ensure each calls toast.success/error — Files: various page files — Done when: every mutation in the app shows a toast on both success and failure — Dependency: 5.5.4, 9.3.1–9.3.4
[ ] 12.6.1 — Handle Stripe card-declined state — Show inline error under payment form, allow retry with different method — Files: /frontend/src/pages/MakePayment.tsx — Done when: test declined card (4000000000000002) shows correct error and allows retry — Dependency: 7.33.2
[ ] 12.7.1 — Handle expired invite token — Show "This invite is no longer valid" message, no form — Files: /frontend/src/pages/AcceptInvite.tsx — Done when: manually expiring a token shows correct message — Dependency: 7.8.2
[ ] 12.7.2 — Handle expired reset-password token — Show "This link has expired" + link back to forgot-password — Files: /frontend/src/pages/ResetPassword.tsx — Done when: manually expiring a token shows correct message — Dependency: 7.6.2
[ ] 12.8.1 — Handle global 401 responses — Axios/fetch interceptor redirects to /login on 401 — Files: /frontend/src/lib/apiClient.ts — Done when: expired session on any authenticated page redirects to login — Dependency: 5.10.2
[ ] 12.8.2 — Handle global 403 responses — Show "Access denied" toast/page for 403 responses (e.g., PM hitting unassigned property) — Files: /frontend/src/lib/apiClient.ts, /frontend/src/pages/AccessDenied.tsx — Done when: PM manually navigating to unassigned property URL sees access-denied state — Dependency: 12.8.1
[ ] 12.9.1 — Add React ErrorBoundary — Wrap route tree, render ServerError page on uncaught render error — Files: /frontend/src/components/ErrorBoundary.tsx, /frontend/src/App.tsx — Done when: throwing a test error in a page renders the 500 page instead of white screen — Dependency: 7.2.1, 5.2.1
[ ] 12.10.1 — Handle offline/failed query state — Show toast + retry button when a query fails due to network error — Files: /frontend/src/lib/queryClient.ts, /frontend/src/components/ui/QueryErrorState.tsx — Done when: disabling network in devtools and refetching shows retry UI — Dependency: 5.10.1

PHASE 13: FULL RESPONSIVENESS AUDIT

[ ] 13.1.1 — Audit sidebar-to-drawer across all landlord/PM screens — Resize each of Dashboard/Properties/Leases/Payments/Maintenance/Tenants/Team/Reports to 375px, confirm sidebar becomes bottom nav/drawer consistently — Files: /frontend/src/layouts/LandlordLayout.tsx (fixes as needed) — Done when: all screens behave identically at 375px — Dependency: 7.10.3–7.25.3
[ ] 13.2.1 — Audit table-to-card transform consistency — Check Leases/Payments/Maintenance/Tenants/Applications tables all transform to stacked cards identically at 375px — Files: /frontend/src/components/ui/Table.tsx (shared fixes) — Done when: all five tables show consistent card styling on mobile — Dependency: 7.15.3, 7.19.3, 7.20.3, 7.22.3, 7.45.3
[ ] 13.3.1 — Audit tab-bar scroll behavior — Check Property Detail and Unit Detail tabs scroll horizontally without cutoff at 375px — Files: /frontend/src/pages/PropertyDetail.tsx, /frontend/src/pages/UnitDetail.tsx — Done when: both verified scrollable with no clipped tab label — Dependency: 7.13.4, 7.14.3
[ ] 13.4.1 — Audit modal-to-bottom-sheet consistency — Check RecordPaymentModal, InviteManagerModal, AddVendorModal all become full-screen sheets at 375px — Files: /frontend/src/components/ui/Modal.tsx (shared fix) — Done when: all three verified consistent — Dependency: 7.18.3, 7.24.4, 7.47.3
[ ] 13.5.1 — Audit form page integrity at 375px — Check CreateLease, PropertyForm, Onboarding remain single-column with no overflow — Files: fixes as needed per page — Done when: no horizontal scroll or clipped fields on any of the three — Dependency: 7.16.3, 7.12.3, 7.9.3
[ ] 13.6.1 — Audit touch target sizes — Inspect every icon-only button (nav items, table row actions, pagination) for 44x44px minimum hit area — Files: /frontend/src/components/ui/Button.tsx and affected pages — Done when: DevTools inspection confirms 44px minimum on a sample of 10 icon buttons across the app — Dependency: all Phase 7 screens
[ ] 13.7.1 — Audit tenant bottom tab bar z-index/visibility — Confirm bottom tab bar stays visible and above content on all tenant screens including modals — Files: /frontend/src/layouts/TenantLayout.tsx — Done when: bottom bar never gets covered by page content across all tenant screens — Dependency: 7.29.3–7.40.3
[ ] 13.8.1 — Cross-browser check — Manually test key flows (login, create lease, pay rent) in Chrome, Safari, Firefox at 1280/768/375px — Files: none (manual QA notes in /docs/CROSS_BROWSER_QA.md) — Done when: no visual/functional breakage found in any of the three browsers — Dependency: 9.8.1
[ ] 13.9.1 — Dark mode responsive check — Toggle dark mode and re-verify contrast/legibility at 375px and 768px on 10 representative screens — Files: fixes as needed — Done when: no contrast issues found on the sampled screens — Dependency: 7.48.1

PHASE 14: PERFORMANCE OPTIMIZATION

[ ] 14.1.1 — Add route-based code splitting — Convert landlord and tenant route imports to React.lazy + Suspense — Files: /frontend/src/routes/landlordRoutes.tsx, /frontend/src/routes/tenantRoutes.tsx — Done when: network tab shows separate chunk loaded only when entering each route group — Dependency: 5.1.2, 5.1.3
[ ] 14.2.1 — Add lazy loading to property/unit images — Add `loading="lazy"` to all img tags for property/unit/listing photos — Files: /frontend/src/pages/PropertiesList.tsx, /frontend/src/pages/PublicListing.tsx — Done when: DevTools network tab shows images load on scroll, not upfront — Dependency: 7.11.2, 7.42.2
[ ] 14.3.1 — Tune React Query cache config — Set staleTime 30s for dashboard queries, 5min for rarely-changing lists (tenants, vendors) — Files: /frontend/src/hooks/queries/\*.ts — Done when: repeated navigation to same page doesn't trigger redundant network calls within staleTime — Dependency: 9.2.1–9.2.5
[ ] 14.4.1 — Audit Prisma schema indexes — Review schema.prisma against all query patterns from Phase 4 controllers, add any missing `@@index` — Files: /backend/prisma/schema.prisma — Done when: `EXPLAIN ANALYZE` on top 5 slowest queries shows index usage — Dependency: 2.9.1, all Phase 4 controllers
[ ] 14.5.1 — Add pagination to Payments list endpoint — Add page/limit query params and response metadata — Files: /backend/src/controllers/paymentController.ts — Done when: Postman test with page=2 returns correct offset results — Dependency: 4.7.1
[ ] 14.5.2 — Add pagination to Maintenance list endpoint — Files: /backend/src/controllers/maintenanceController.ts — Done when: verified with page param — Dependency: 4.9.1
[ ] 14.5.3 — Add pagination to Tenants/Leases list endpoints — Files: /backend/src/controllers/tenantController.ts, /backend/src/controllers/leaseController.ts — Done when: verified with page param — Dependency: 4.12.1, 4.3.2
[ ] 14.5.4 — Wire pagination controls to frontend tables — Add "Load more" / page number UI wired to paginated endpoints — Files: /frontend/src/pages/PaymentsOverview.tsx, /frontend/src/pages/MaintenanceQueue.tsx, /frontend/src/pages/LeasesList.tsx, /frontend/src/pages/TenantDirectory.tsx — Done when: clicking next page fetches and appends/replaces correct rows — Dependency: 14.5.1–14.5.3
[ ] 14.6.1 — Run Lighthouse audit — Run Lighthouse on Landing, Landlord Dashboard, Tenant Dashboard; note scores — Files: /docs/LIGHTHOUSE_AUDIT.md — Done when: report saved with baseline scores — Dependency: 9.8.1
[ ] 14.6.2 — Fix top Lighthouse-flagged issues — Address highest-impact flagged items (image sizing, unused JS, etc.) — Files: varies per finding — Done when: re-run Lighthouse shows measurable improvement — Dependency: 14.6.1
[ ] 14.7.1 — Analyze frontend bundle size — Run vite-bundle-visualizer, identify largest dependencies — Files: /frontend/vite.config.ts (add plugin) — Done when: bundle report generated and reviewed — Dependency: 14.1.1
[ ] 14.7.2 — Remove/replace oversized dependencies — Based on 14.7.1 findings, remove unused imports or swap heavy libs — Files: varies — Done when: bundle size reduced measurably, re-run confirms — Dependency: 14.7.1
[ ] 14.8.1 — Configure Prisma connection pooling — Set up PgBouncer/Prisma Accelerate connection string for Railway deployment — Files: /backend/.env (production), /backend/prisma/schema.prisma (datasource config) — Done when: production deploy doesn't exhaust connections under repeated requests — Dependency: 16.2.1 (documented here, executed at deploy time)

PHASE 15: TESTING AND BUG FIXING

[ ] 15.1.1 — Install Vitest for backend — Configure Vitest test runner in backend — Files: /backend/vitest.config.ts, /backend/package.json — Done when: `npm test` runs a trivial passing test — Dependency: 1.1.1
[ ] 15.1.2 — Write unit tests for rent calculation logic — Test leaseService rent-due-day and lease-validity functions — Files: /backend/src/services/leaseService.test.ts — Done when: tests pass for valid and invalid configs — Dependency: 4.4.1, 15.1.1
[ ] 15.1.3 — Write unit tests for late fee logic — Test applyLateFees job logic in isolation — Files: /backend/src/jobs/applyLateFees.test.ts — Done when: tests pass for grace-period edge cases (exactly on boundary, before, after) — Dependency: 4.6.1, 15.1.1
[ ] 15.2.1 — Set up test database — Configure a separate test Postgres schema/DB for integration tests — Files: /backend/.env.test — Done when: test suite connects to isolated DB, doesn't touch dev data — Dependency: 2.10.1
[ ] 15.2.2 — Write integration tests for auth routes — Test signup/login/invite-accept flows against test DB — Files: /backend/src/routes/auth.test.ts — Done when: all tests pass in isolation — Dependency: 3.2.1–3.8.1, 15.2.1
[ ] 15.2.3 — Write integration tests for lease routes — Test create/terminate/renew against test DB — Files: /backend/src/routes/leases.test.ts — Done when: all tests pass — Dependency: 4.3.1–4.3.5, 15.2.1
[ ] 15.2.4 — Write integration tests for payment routes — Test manual payment and Stripe intent creation (mocked Stripe) against test DB — Files: /backend/src/routes/payments.test.ts — Done when: all tests pass — Dependency: 4.7.1–4.7.2, 15.2.1
[ ] 15.3.1 — Write RLS policy test script — Automated script creates two landlord accounts, confirms cross-account query returns empty — Files: /backend/tests/rls.test.ts — Done when: script passes consistently — Dependency: 2.12.2, 2.12.3
[ ] 15.4.1 — Manual QA: landlord onboarding journey — Execute full signup → verify → onboarding → dashboard flow as a fresh user — Files: /docs/QA*LANDLORD_ONBOARDING.md (log findings) — Done when: journey completes with no blockers, findings logged — Dependency: 9.8.1
[ ] 15.5.1 — Manual QA: tenant journey — Execute invite → accept → pay rent → submit ticket as a fresh tenant — Files: /docs/QA_TENANT_JOURNEY.md — Done when: journey completes with no blockers, findings logged — Dependency: 9.8.1
[ ] 15.6.1 — Manual QA: PM scoped access — Verify PM cannot see/act on unassigned properties via UI and direct URL — Files: /docs/QA_PM_SCOPING.md — Done when: all unauthorized attempts correctly blocked, findings logged — Dependency: 3.10.3, 12.8.2
[ ] 15.7.1 — Manual QA: V2 features — Test listings, applications, messaging, vendors end-to-end if built — Files: /docs/QA_V2_FEATURES.md — Done when: findings logged for each V2 feature tested — Dependency: 7.39.2–7.47.3
[ ] 15.8.1 — Bug triage session — Compile all findings from 15.4–15.7 into a prioritized bug list — Files: /docs/BUG_TRACKER.md — Done when: every finding has a priority (P0/P1/P2) — Dependency: 15.4.1–15.7.1
[ ] 15.8.2 — Fix P0 bugs — Address all blocking bugs from triage — Files: varies — Done when: all P0 items marked resolved in bug tracker — Dependency: 15.8.1
[ ] 15.8.3 — Fix P1 bugs — Address all high-priority non-blocking bugs — Files: varies — Done when: all P1 items marked resolved — Dependency: 15.8.2
[ ] 15.9.1 — Regression pass — Re-run all manual QA journeys (15.4–15.7) after fixes — Files: update /docs/QA*\*.md files — Done when: no previously-broken flow reproduces the same bug — Dependency: 15.8.3

PHASE 16: DEPLOYMENT

[ ] 16.1.1 — Create Vercel project — Link GitHub repo's /frontend to a new Vercel project — Files: /frontend/vercel.json (if needed) — Done when: Vercel shows a successful preview deploy — Dependency: 0.7.1, 1.14.1
[ ] 16.1.2 — Set Vercel env vars — Add all VITE\_-prefixed env vars (Supabase URL/anon key, Stripe publishable key, API base URL) in Vercel dashboard — Files: none (dashboard config) — Done when: preview deploy loads without missing-env errors — Dependency: 16.1.1
[ ] 16.2.1 — Create Railway project — Link GitHub repo's /backend to a new Railway project — Files: /backend/railway.json (if needed) — Done when: Railway shows a successful deploy with running server — Dependency: 0.7.1, 1.14.1
[ ] 16.2.2 — Set Railway env vars — Add DATABASE_URL, Supabase service key, Stripe secret+webhook secret, Resend key, JWT secret — Files: none (dashboard config) — Done when: backend starts successfully with all env vars loaded — Dependency: 16.2.1
[ ] 16.3.1 — Set production CORS origin — Update backend CORS config to allow the deployed Vercel domain — Files: /backend/src/index.ts — Done when: frontend production build can call backend without CORS error — Dependency: 16.1.1, 16.2.1, 1.12.1
[ ] 16.4.1 — Run production migrations — Run `prisma migrate deploy` against production Supabase DB — Files: none (CLI command) — Done when: production DB schema matches local schema.prisma — Dependency: 16.2.2, 2.10.1
[ ] 16.5.1 — Configure Stripe webhook endpoint — Add production backend webhook URL in Stripe dashboard, copy new webhook secret into Railway env — Files: none (dashboard config) — Done when: Stripe CLI or dashboard test event reaches production endpoint successfully — Dependency: 4.8.1, 16.2.2
[ ] 16.6.1 — Configure custom domain (optional) — Point custom domain DNS to Vercel (frontend) and Railway (backend/API subdomain) — Files: none (DNS config) — Done when: both domains resolve with valid SSL — Dependency: 16.1.1, 16.2.1
[ ] 16.7.1 — Switch to Stripe live keys — Replace test keys with live keys in Railway/Vercel env vars — Files: none (dashboard config) — Done when: env vars updated and redeployed — Dependency: 16.2.2, 10.1.1
[ ] 16.7.2 — Verify real low-value transaction — Run one real $1 test payment through the live flow, then refund — Files: none (manual test) — Done when: transaction appears in Stripe dashboard and ledger correctly — Dependency: 16.7.1
[ ] 16.8.1 — Production smoke test — Repeat 9.8.1 full journey against the live production URLs — Files: /docs/PRODUCTION_SMOKE_TEST.md — Done when: full journey completes successfully in production — Dependency: 16.4.1, 16.5.1, 16.7.2
[ ] 16.9.1 — Configure automated DB backups — Enable Supabase's daily backup setting for the production project — Files: none (dashboard config) — Done when: Supabase dashboard confirms daily backup schedule active — Dependency: 16.4.1

PHASE 17: POST-LAUNCH

[ ] 17.1.1 — Install Sentry SDK frontend — Add @sentry/react, initialize with DSN in main.tsx — Files: /frontend/src/main.tsx, /frontend/.env — Done when: a manually thrown test error appears in Sentry dashboard — Dependency: 0.8.1, 16.1.2
[ ] 17.1.2 — Install Sentry SDK backend — Add @sentry/node, initialize in index.ts — Files: /backend/src/index.ts, /backend/.env — Done when: a manually thrown test error appears in Sentry dashboard — Dependency: 0.8.1, 16.2.2
[ ] 17.2.1 — Set up uptime monitoring — Configure a simple health-check ping (e.g., UptimeRobot or Railway's built-in) against /health endpoint — Files: /backend/src/routes/health.ts — Done when: monitoring dashboard shows green status — Dependency: 16.2.1
[ ] 17.3.1 — Set up basic analytics — Add Vercel Analytics or Plausible script to frontend — Files: /frontend/index.html or /frontend/src/main.tsx — Done when: dashboard shows real page-view events after a test visit — Dependency: 16.1.1
[ ] 17.4.1 — Create feedback channel — Add a simple "Report an issue" mailto link or form in Account Settings — Files: /frontend/src/pages/AccountSettings.tsx — Done when: link/form is visible and functional — Dependency: 7.26.2
[ ] 17.5.1 — Weekly Sentry review (recurring) — Review new errors weekly for first month, triage top 3 — Files: /docs/SENTRY_REVIEW_LOG.md — Done when: log entry created each week with findings and action items — Dependency: 17.1.1, 17.1.2
[ ] 17.6.1 — Plan V2 rollout schedule — Document which V2 features (if any deferred) ship next and rough timeline — Files: /docs/V2_ROADMAP.md — Done when: document lists prioritized remaining features with target dates — Dependency: none
═══════════════════════════════════════════════════════════════
