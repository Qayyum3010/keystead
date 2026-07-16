# Property Management System — Complete Feature List (Revised)

*This revision folds in every previously-excluded feature except native mobile apps and SaaS billing, using free/self-built approaches wherever a paid vendor would normally be used (e.g., basic e-signature capture instead of DocuSign, self-declared screening instead of TransUnion).*

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 1. AUTHENTICATION AND ACCOUNT MANAGEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Landlord Signup (Email/Password)** — Self-registration with email, password, full name; creates a Landlord account. User types: Landlord. Priority: MVP. Type: BOTH.

**Email Verification** — Sends verification link on signup; limited functionality until verified. User types: All. Priority: MVP. Type: BOTH.

**Login (Email/Password)** — Standard login with JWT/session token issuance. User types: All. Priority: MVP. Type: BOTH.

**Logout** — Invalidates current session/token. User types: All. Priority: MVP. Type: BOTH.

**"Remember Me" / Persistent Session** — Keeps user logged in across browser restarts via refresh token. User types: All. Priority: MVP. Type: BOTH.

**Forgot Password / Reset Flow** — Email-based reset link, time-limited token, new password form. User types: All. Priority: MVP. Type: BOTH.

**Invite-Based Account Creation (Tenant & Property Manager)** — Email invite tied to a specific unit/property; accepting sets password and activates account. User types: Tenant, Property Manager. Priority: MVP. Type: BOTH.

**Resend Invite** — Landlord/PM can resend an expired or unopened invite. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Revoke Pending Invite** — Cancel an invite before it's accepted. User types: Landlord. Priority: MVP. Type: BOTH.

**OAuth Login (Google)** — "Continue with Google" for faster signup/login. User types: All. Priority: V2. Type: BOTH.

**Two-Factor Authentication (2FA)** — Optional TOTP-based 2FA for accounts with financial data access. User types: Landlord, PM. Priority: V2. Type: BOTH.

**Session Management / Active Devices List** — View and revoke active login sessions. User types: All. Priority: V2. Type: BOTH.

**Profile Management** — Edit name, phone, emergency contact, profile photo. User types: All. Priority: MVP. Type: BOTH.

**Avatar/Photo Upload** — Upload and crop a profile picture. User types: All. Priority: V2. Type: BOTH.

**Account Settings Page** — Central hub for profile, security, notification, language preferences. User types: All. Priority: MVP. Type: FRONTEND.

**Notification Preferences** — Toggle email notifications per event type. User types: All. Priority: MVP. Type: BOTH.

**Change Password (while logged in)** — Requires current password confirmation. User types: All. Priority: MVP. Type: BOTH.

**Change Email Address** — Requires re-verification of new email. User types: All. Priority: V2. Type: BOTH.

**Account Deactivation** — Landlord deactivates a tenant/PM account; preserves historical data. User types: Landlord. Priority: MVP. Type: BOTH.

**Account Deletion (Self-Service)** — Full data deletion request with retention warning. User types: Landlord. Priority: V2. Type: BOTH.

**Role-Based Redirect on Login** — Routes user to correct dashboard automatically. User types: All. Priority: MVP. Type: FRONTEND.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 2. CORE FEATURES (PRIMARY VALUE FEATURES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### 2.1 Property Management

**Create Property** — Name, full address, property type. User types: Landlord. Priority: MVP. Type: BOTH.

**Edit Property Details** — Update name/address/type. User types: Landlord, PM (if permitted). Priority: MVP. Type: BOTH.

**Delete Property** — Blocked if active leases exist; confirmation required. User types: Landlord. Priority: MVP. Type: BOTH.

**Property List View** — Occupancy %, unit count, monthly income at a glance. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Property Detail Page** — Units, tenants, financial summary, activity. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Property Photo Upload** — Cover photo(s) for the property. User types: Landlord. Priority: V2. Type: BOTH.

**Archive Property** — Soft-hide without deleting historical data. User types: Landlord. Priority: V2. Type: BOTH.

**Public Listing Page for Vacant Units** — A shareable, unauthenticated public page per vacant unit (photos, description, rent, contact form) that generates a "lead" the landlord can view internally. User types: Landlord (creates), Public (views). Priority: V2. Type: BOTH.

**Listing Lead Capture Form** — Public visitors submit name/email/phone/message on a listing page; lead appears in landlord's dashboard. User types: Landlord (views), Public (submits). Priority: V2. Type: BOTH.

**Listing Publish/Unpublish Toggle** — Landlord controls whether a unit's public page is live. User types: Landlord. Priority: V2. Type: BOTH.

### 2.2 Unit Management

**Add Unit to Property** — Unit number, bed/bath, sq ft, base rent. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Edit Unit Details** — Update specs, status. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Delete Unit** — Blocked if unit has an active lease. User types: Landlord. Priority: MVP. Type: BOTH.

**Unit Status Tracking** — Vacant / Occupied / Under Maintenance, auto-updates from lease status. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Unit List with Filters** — Filter by property, status, bed/bath. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Unit Detail Page** — Current tenant, lease, payment status, tickets, tenant history. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Unit Photo Gallery** — Multiple photos per unit. User types: Landlord. Priority: V2. Type: BOTH.

### 2.3 Lease Management

**Create Lease** — Select unit, assign/invite tenant, dates, rent, due day, deposit. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Auto-Generate Lease PDF** — Fills a lease template with entered data. User types: Landlord, PM, Tenant (view/download). Priority: MVP. Type: BOTH.

**Upload Custom Lease Document** — Alternative to auto-generation. User types: Landlord, PM. Priority: V2. Type: BOTH.

**In-App E-Signature Capture (Basic)** — Landlord and tenant each draw/type a signature that's stamped onto the lease PDF with a timestamp and IP address audit log. Not a certified legal e-signature service (no ESIGN-Act-level identity verification) — presented to users as "acknowledgement signature," not a DocuSign replacement, avoiding paid vendor cost while still capturing consent. User types: Landlord, Tenant. Priority: V2. Type: BOTH.

**Signature Audit Trail** — Records who signed, when, and from what IP for each signed document. User types: Landlord (view). Priority: V2. Type: BACKEND.

**Edit Lease Terms** — Update rent, dates, with audit trail. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Terminate Lease Early** — Set early end date, release unit, reason field. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Lease Renewal Flow** — New term for same tenant/unit, pre-filled prior data. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Lease Expiration Alerts** — Dashboard flag when lease is within 30/60 days of ending. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Lease History per Unit** — All past leases/tenants for a unit. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Lease Status Badge** — Active / Expiring Soon / Expired / Terminated. User types: All. Priority: MVP. Type: FRONTEND.

### 2.4 Rent & Payments

**Record Manual Payment** — Landlord/PM logs a cash/check payment. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Tenant Online Rent Payment (Stripe)** — Card or ACH payment in-app. User types: Tenant. Priority: MVP. Type: BOTH.

**Payment History / Ledger per Lease** — Chronological charges/payments with running balance. User types: Landlord, PM, Tenant (own lease). Priority: MVP. Type: BOTH.

**Automatic Monthly Rent Charge Generation** — System auto-creates a "due" record each month per lease terms. User types: System. Priority: MVP. Type: BACKEND.

**Overdue Payment Flagging** — Auto-flags payments past due_date. User types: Landlord, PM, Tenant. Priority: MVP. Type: BOTH.

**Automated Late Fee Calculation** — Configurable per-lease late fee rule (flat amount or % of rent, grace period in days); system auto-appends a late fee charge to the ledger once a payment crosses the grace period, with an override option for landlord to waive it. User types: Landlord (configures/waives), Tenant (sees charge). Priority: MVP. Type: BOTH.

**Partial Payment Support** — Accept payment less than full rent amount; balance carries forward. User types: Landlord, PM, Tenant. Priority: V2. Type: BOTH.

**Payment Receipt Generation** — Auto-emailed/downloadable receipt after payment. User types: Tenant. Priority: MVP. Type: BOTH.

**Payment Method Management (Tenant)** — Save card/bank account via Stripe. User types: Tenant. Priority: MVP. Type: BOTH.

**Refund a Payment** — Landlord issues a Stripe refund. User types: Landlord. Priority: V2. Type: BOTH.

**Payment Export (CSV)** — Download payment history. User types: Landlord. Priority: MVP. Type: BOTH.

**Accounting Export (Accountant-Ready CSV/Spreadsheet Format)** — Structured export (date, category, income/expense, property) formatted to be directly importable into QuickBooks/Wave/Excel manually — a free alternative to a paid live API sync. User types: Landlord. Priority: V2. Type: BOTH.

**Basic Expense Tracking** — Landlord manually logs property-related expenses (repairs, taxes, insurance) against a property for simple profit/loss visibility, feeding the accounting export above. User types: Landlord. Priority: V2. Type: BOTH.

**Security Deposit Tracking** — Track deposit held separately from rent ledger; record deductions/return at lease end. User types: Landlord, PM. Priority: V2. Type: BOTH.

### 2.5 Maintenance Requests

**Submit Maintenance Request** — Title, description, priority, photo(s). User types: Tenant. Priority: MVP. Type: BOTH.

**Maintenance Request List (Tenant view)** — Tenant's own tickets and statuses. User types: Tenant. Priority: MVP. Type: BOTH.

**Maintenance Request Queue (Landlord/PM view)** — All open tickets, filterable/sortable. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Update Ticket Status** — Open → In Progress → Resolved → Closed. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Assign Ticket to Staff/Vendor Contact** — Assign a request to a PM or an external vendor entry (see 2.6 below) for tracking who's handling it — not a marketplace, just an internal assignment field. User types: Landlord. Priority: V2. Type: BOTH.

**Maintenance Comment Thread** — Threaded discussion on a ticket. User types: All (scoped). Priority: MVP. Type: BOTH.

**Priority Levels** — Low/Medium/High/Urgent. User types: Tenant (sets), Landlord/PM (can override). Priority: MVP. Type: BOTH.

**Photo Upload on Ticket** — Multiple photos, including "after" photos from landlord/PM. User types: Tenant, Landlord/PM. Priority: MVP. Type: BOTH.

**Maintenance History per Unit** — All past tickets for recurring-issue tracking. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Estimated Resolution Date** — Landlord/PM sets an expected fix date, shown to tenant. User types: Landlord, PM. Priority: V2. Type: BOTH.

### 2.6 Vendor Contact Directory (Lightweight — Not a Marketplace)

**Vendor Contact List** — Landlord maintains a simple private address book of contractors/handymen they personally use (name, trade, phone, notes) — purely a reference list, no external vendor accounts, bookings, or payments. User types: Landlord. Priority: V2. Type: BOTH.

**Link Vendor to Maintenance Ticket** — Note which vendor handled a given repair, for future reference. User types: Landlord, PM. Priority: V2. Type: BOTH.

### 2.7 Tenant Screening (Self-Declared, Free Tier)

**Tenant Application Form** — Prospective tenant fills a self-reported application (employment, income, prior address, references) via a link the landlord sends — no paid credit/background check vendor integrated. User types: Prospective Tenant (public, tokenized link), Landlord (views). Priority: V2. Type: BOTH.

**Application Review Dashboard** — Landlord views submitted applications per unit, marks as Approved/Rejected/Pending. User types: Landlord. Priority: V2. Type: BOTH.

**Reference Contact Log** — Landlord manually logs notes after calling a reference provided in the application (free alternative to automated verification). User types: Landlord. Priority: V2. Type: BOTH.

**Convert Approved Application to Lease** — One click pre-fills a new lease from an approved application's data. User types: Landlord. Priority: V2. Type: BOTH.

*Note: no credit/criminal background check is performed — this is explicitly a free, self-service reference/application tracker, not FCRA-regulated screening. This distinction should be clearly disclosed in-app.*

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 3. USER EXPERIENCE AND INTERFACE FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Empty States** — Custom illustrations/messages with clear CTAs for no properties/tickets/payments/leases. User types: All. Priority: MVP. Type: FRONTEND.

**Skeleton Loading Screens** — Dashboard cards, tables, lists. User types: All. Priority: MVP. Type: FRONTEND.

**Error States** — Friendly messages, inline form validation, 404/403 pages. User types: All. Priority: MVP. Type: BOTH.

**Toast Notifications for Actions** — Success/error toast on every create/update/delete. User types: All. Priority: MVP. Type: FRONTEND.

**Confirmation Modals for Destructive Actions** — Delete/terminate/revoke all require explicit confirm. User types: All. Priority: MVP. Type: FRONTEND.

**Global Search** — Search tenants, units, properties, leases from one bar. User types: Landlord, PM. Priority: V2. Type: BOTH.

**Filters and Sorting** — On unit list, payment list, maintenance queue, applications. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**List/Table View Toggle** — Card grid vs. table for properties/units. User types: Landlord, PM. Priority: V2. Type: FRONTEND.

**Pagination** — All list endpoints paginated. User types: All. Priority: MVP. Type: BOTH.

**Onboarding Wizard** — Guided first-time setup: property → unit → invite tenant. User types: Landlord. Priority: MVP. Type: FRONTEND.

**Tooltips / Help Text** — Inline explanations on complex fields. User types: All. Priority: V2. Type: FRONTEND.

**Responsive Mobile Web Experience** — Full functionality on mobile browser (not a native app). User types: All. Priority: MVP. Type: FRONTEND.

**Accessibility (ARIA + Keyboard Nav)** — Semantic HTML, ARIA labels, keyboard tab nav, focus states, contrast compliance. User types: All. Priority: MVP. Type: FRONTEND.

**Dark Mode Toggle** — Optional dark theme, respects system preference. User types: All. Priority: V2. Type: FRONTEND.

**Print-Friendly Views** — Lease and payment history print cleanly. User types: Landlord. Priority: V2. Type: FRONTEND.

**Multi-Language Interface (i18n)** — UI text externalized into translation files; ship with English + one additional language (e.g., Spanish) as a free, self-translated toggle (no paid translation service). User types: All. Priority: V2. Type: BOTH.

**Language Preference Setting** — User selects preferred UI language in account settings, persisted per user. User types: All. Priority: V2. Type: BOTH.

**Multi-Currency Display Support** — Landlord sets a portfolio-level currency (e.g., USD, EUR, NGN); all amounts render formatted in that currency using free static exchange-rate-free display (no live FX conversion, just correct symbol/formatting per locale, since cross-currency conversion isn't needed within a single landlord's portfolio). User types: Landlord (sets), All (view). Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 4. NOTIFICATIONS AND COMMUNICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**In-App Notification Bell/Center** — Unread count, dropdown/panel of recent events. User types: All. Priority: MVP. Type: BOTH.

**Mark Notification Read/Unread** — Individually or "mark all as read." User types: All. Priority: MVP. Type: BOTH.

**Real-Time Notification Delivery (WebSocket)** — Notification bell and maintenance queue update live via WebSocket connection (e.g., Socket.io or Supabase Realtime) instead of polling — free to implement using Supabase's built-in Realtime channels. User types: All. Priority: V2. Type: BOTH.

**Real-Time Maintenance Comment Sync** — New comments on a ticket appear live for anyone viewing it, without refresh. User types: All (scoped). Priority: V2. Type: BOTH.

**Email: Tenant Invite** — Sent on landlord/PM invite. User types: Tenant. Priority: MVP. Type: BACKEND.

**Email: Payment Confirmation/Receipt** — Sent after successful payment. User types: Tenant. Priority: MVP. Type: BACKEND.

**Email: Payment Received (Landlord)** — Notifies landlord/PM when tenant pays. User types: Landlord, PM. Priority: MVP. Type: BACKEND.

**Email: Rent Due Reminder** — Sent X days before due date. User types: Tenant. Priority: MVP. Type: BACKEND.

**Email: Rent Overdue Alert** — Sent past due date. User types: Tenant, Landlord, PM. Priority: MVP. Type: BACKEND.

**Email: Late Fee Applied** — Sent when an automated late fee is charged. User types: Tenant. Priority: MVP. Type: BACKEND.

**Email: New Maintenance Request** — Sent to landlord/PM on ticket submission. User types: Landlord, PM. Priority: MVP. Type: BACKEND.

**Email: Maintenance Status Update** — Sent to tenant on status change. User types: Tenant. Priority: MVP. Type: BACKEND.

**Email: Lease Expiring Soon** — Sent 30/60 days before lease end. User types: Landlord, PM. Priority: MVP. Type: BACKEND.

**Email: New Rental Application Received** — Sent to landlord when a prospective tenant submits an application. User types: Landlord. Priority: V2. Type: BACKEND.

**Email: New Listing Lead** — Sent to landlord when someone submits interest on a public listing page. User types: Landlord. Priority: V2. Type: BACKEND.

**Notification Preferences per Category** — Granular opt-in/out per event type. User types: All. Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 5. COLLABORATION AND MULTI-USER FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Invite Property Manager to Property** — Landlord delegates management of specific properties. User types: Landlord. Priority: MVP. Type: BOTH.

**Property Manager Scoped Access** — PM only sees/acts on assigned properties (server-enforced). User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Revoke Property Manager Access** — Landlord removes a PM's access. User types: Landlord. Priority: MVP. Type: BOTH.

**Maintenance Ticket Comment Thread** — Threaded tenant ↔ landlord/PM communication per ticket. User types: All (scoped). Priority: MVP. Type: BOTH.

**Direct In-App Messaging (Landlord ↔ Tenant)** — General-purpose 1:1 message thread per lease, separate from maintenance tickets, for non-ticket communication (e.g., "can I get a copy of my lease"), free to build using the same DB/notification infrastructure already in place. User types: Landlord, PM, Tenant. Priority: V2. Type: BOTH.

**Message Read Receipts** — Shows when the other party has read a message. User types: All. Priority: V2. Type: BOTH.

**Activity Log per Property** — Chronological feed of key events. User types: Landlord, PM. Priority: V2. Type: BOTH.

**@Mentions in Comments** — Tag a specific PM/landlord in a maintenance comment. User types: Landlord, PM. Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 6. ADMIN AND MANAGEMENT FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Landlord Dashboard (Portfolio Overview)** — Properties/units, occupancy %, income collected vs. expected, open tickets, upcoming lease expirations, pending applications. User types: Landlord. Priority: MVP. Type: BOTH.

**Property Manager Dashboard** — Same, scoped to assigned properties. User types: PM. Priority: MVP. Type: BOTH.

**Financial Reports Summary** — Income by property/month, delinquency rate, expenses, net profit estimate. User types: Landlord. Priority: MVP. Type: BOTH.

**Audit Trail on Lease Changes** — Log of who changed what and when. User types: Landlord (view). Priority: V2. Type: BOTH.

**Tenant Directory** — Searchable list of all current/past tenants. User types: Landlord, PM. Priority: MVP. Type: BOTH.

**Applicant Directory** — Searchable list of all submitted rental applications across properties. User types: Landlord. Priority: V2. Type: BOTH.

**Vendor Directory Management** — View/edit all saved vendor contacts. User types: Landlord. Priority: V2. Type: BOTH.

**Internal Platform Admin (Future)** — Support/debug tooling for the app operator, not tenant-facing. User types: Platform Admin (future). Priority: V2. Type: BACKEND.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 7. AI FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**None — explicitly out of scope**, per your project spec.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 8. DATA AND CONTENT MANAGEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**CSV Export — Payment History** — Full or filtered payment ledger. User types: Landlord. Priority: MVP. Type: BOTH.

**CSV Export — Tenant List** — Tenant contact info/lease summary. User types: Landlord. Priority: V2. Type: BOTH.

**CSV Export — Accounting-Ready Format** — See 2.4 above. User types: Landlord. Priority: V2. Type: BOTH.

**Lease PDF Download** — Generated, uploaded, or signed document. User types: Landlord, PM, Tenant. Priority: MVP. Type: BOTH.

**Payment Receipt PDF Download** — Individual receipt download. User types: Tenant. Priority: MVP. Type: BOTH.

**File Storage for Maintenance Photos & Documents** — Secure, access-controlled storage with signed URLs. User types: All. Priority: MVP. Type: BACKEND.

**Data Backup (Automated DB Backups)** — Daily automated backups via hosting provider. User types: N/A. Priority: MVP. Type: BACKEND.

**Occupancy & Income Charts** — Visual trend charts on dashboard. User types: Landlord, PM. Priority: V2. Type: BOTH.

**Expense vs. Income Chart** — Simple profit/loss visualization per property. User types: Landlord. Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 9. INTEGRATIONS AND THIRD-PARTY CONNECTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Stripe Integration** — Card + ACH rent payments, webhook-driven status updates. User types: Tenant, Landlord. Priority: MVP. Type: BOTH.

**Resend (Email) Integration** — All transactional email delivery. User types: All. Priority: MVP. Type: BACKEND.

**Supabase Realtime Integration** — Powers WebSocket-based live notifications/messaging (free tier). User types: All. Priority: V2. Type: BACKEND.

**Google Calendar Sync** — Export lease expiration/maintenance dates to landlord's calendar (free via Google Calendar API). User types: Landlord, PM. Priority: V2. Type: BOTH.

**Accounting Export Compatibility** — Free-format CSV structured for manual import into QuickBooks/Wave (no paid live API sync). User types: Landlord. Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 10. SAAS-SPECIFIC FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Skipped — confirmed not a SaaS product.**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 11. PERFORMANCE AND TECHNICAL FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Optimistic UI Updates** — Instant UI feedback before server confirms, rollback on failure. User types: All. Priority: V2. Type: FRONTEND.

**Lazy Loading Images** — Unit/property photos load on-scroll. User types: All. Priority: MVP. Type: FRONTEND.

**API Response Caching** — Client-side caching (React Query) for dashboard data. User types: All. Priority: MVP. Type: FRONTEND.

**Real-Time Sync via WebSocket** — Replaces polling for notifications, messages, and maintenance comments (see Section 4/5). User types: All. Priority: V2. Type: BOTH.

**Polling Fallback** — If WebSocket connection drops, falls back to periodic polling to guarantee delivery. User types: All. Priority: V2. Type: BOTH.

**Database Query Indexing** — Indexes on all foreign keys and frequently filtered fields. User types: N/A. Priority: MVP. Type: BACKEND.

**Rate Limiting on API** — Especially on auth and payment endpoints. User types: N/A. Priority: MVP. Type: BACKEND.

**CORS Configuration** — Explicit allowed-origins config. User types: N/A. Priority: MVP. Type: BACKEND.

**Fast Initial Load (Code Splitting)** — Route-based splitting so tenant portal doesn't load landlord-only code. User types: All. Priority: V2. Type: FRONTEND.

**Basic SEO for Public Listing Pages** — Meta tags, Open Graph tags, sitemap entries for public unit listing pages so they're discoverable/shareable (relevant now that public listings exist). User types: N/A. Priority: V2. Type: BOTH.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## FEATURES TO REVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- **In-app e-signature vs. simple "I agree" checkbox** — the drawn-signature approach adds real UI/canvas work; a simpler checkbox + timestamp + IP log achieves similar practical value for much less effort. Decide which fidelity you want before building.
- **Tenant screening self-service form** — since there's no real background check, consider whether this feature adds enough value to justify build time, or whether it risks giving landlords false confidence ("I screened this tenant") without real verification. May be worth a stronger in-app disclaimer.
- **Multi-language (i18n) scope** — full i18n infrastructure (translation key extraction, locale routing) is a real time investment even without paid translation. Consider whether just Spanish + English is enough to demonstrate the capability for portfolio purposes, versus building the full extensible system.
- **WebSocket real-time layer** — meaningfully increases backend complexity (connection handling, reconnection logic, scaling considerations) versus polling. Given your 5-week timeline, this is a strong candidate to explicitly defer past MVP even though it's now listed.
- **Public listing pages / lead capture** — this expands the app's identity slightly toward "marketing tool," which was previously deliberately excluded to keep scope tight. Confirm you're comfortable with that scope expansion.
- **Vendor directory vs. full vendor marketplace** — I kept this deliberately lightweight (a private contact list) rather than a marketplace, since a marketplace was explicitly excluded before. Confirm this scoped-down version matches what you meant by "add it back in."


