# Keystead — User Flows and Screen Documentation

*This document covers every screen in Keystead, MVP and V2. Screens are grouped by section. All routes assume the app is mounted at the root domain; the tenant portal and public pages use their own route prefixes as noted.*

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION A: PUBLIC / MARKETING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━ SCREEN: Landing Page ━━━
**URL / Route:** `/`
**Access:** Public (unauthenticated)
**Purpose:** Explain what Keystead does and drive visitors to sign up as a landlord.

**LAYOUT STRUCTURE:** Single column, full-width sections stacked vertically. Sticky top nav. Hero section, feature highlights (3-4 column grid on desktop), how-it-works steps, footer.

**CONTENT AND COMPONENTS:**
- Top nav: Keystead logo (left), nav links ("Features," "Pricing" — links to a simple anchor since not SaaS, or omit), "Log In" text link, "Get Started" primary button (right)
- Hero: H1 headline (e.g., "Property management, without the spreadsheets"), subheadline, primary CTA button ("Get Started Free"), secondary CTA ("Log In"), hero illustration/screenshot of dashboard
- Feature grid: 4 cards — Properties & Units, Rent Collection, Maintenance Tracking, Tenant Portal — each with icon, title, one-line description
- How It Works: 3-step numbered section (Add your property → Invite tenants → Get paid & manage maintenance)
- Social proof/testimonial section (placeholder for portfolio purposes) — optional
- Footer: logo, links (About, Contact, Terms, Privacy), copyright

**FEATURES ON THIS SCREEN:** None from feature list directly — this is a marketing entry point to Signup.

**USER FLOWS:**
Flow: "Sign up from landing page"
1. User clicks "Get Started Free" in hero or nav
2. Navigates to `/signup`

Flow: "Log in from landing page"
1. User clicks "Log In"
2. Navigates to `/login`

**NAVIGATION FROM THIS SCREEN:** → `/signup`, → `/login`

**RESPONSIVE BEHAVIOUR:**
- Tablet (768px): Feature grid becomes 2 columns.
- Mobile (375px): Nav collapses to logo + hamburger menu (opens full-screen menu with Log In/Get Started); feature grid becomes single column; hero text/CTA stack vertically, illustration shrinks or moves below text.

---

━━━ SCREEN: 404 Not Found ━━━
**URL / Route:** `*` (catch-all)
**Access:** Public
**Purpose:** Inform the user the page doesn't exist and route them back to safety.

**LAYOUT STRUCTURE:** Centered single-column content, vertically and horizontally centered on the page.

**CONTENT AND COMPONENTS:** Large "404" numeral or illustration, heading ("Page not found"), short supporting text, primary button ("Go to Dashboard" if logged in / "Go Home" if not).

**FEATURES ON THIS SCREEN:** None.

**USER FLOWS:**
Flow: "Return to safety"
1. User clicks the button
2. Navigates to `/dashboard` (if authenticated) or `/` (if not)

**NAVIGATION FROM THIS SCREEN:** → `/dashboard` or `/`

**RESPONSIVE BEHAVIOUR:** Same centered layout at all sizes; illustration scales down on mobile.

---

━━━ SCREEN: 500 Server Error ━━━
**URL / Route:** Rendered in-place on any route when an unrecoverable API/render error occurs
**Access:** Public/Authenticated
**Purpose:** Gracefully communicate a system failure without a blank white screen.

**LAYOUT STRUCTURE:** Centered single-column content, identical structure to 404.

**CONTENT AND COMPONENTS:** Illustration (broken/gear icon), heading ("Something went wrong"), short apology text, "Try Again" button (reloads), "Go to Dashboard" secondary link.

**FEATURES ON THIS SCREEN:** None.

**USER FLOWS:**
Flow: "Retry"
1. User clicks "Try Again" → page reloads
Error case: if reload also fails, message persists; no infinite loop triggered.

**NAVIGATION FROM THIS SCREEN:** → reload current route, → `/dashboard`

**RESPONSIVE BEHAVIOUR:** Same at all breakpoints, content scales down.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION B: AUTHENTICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━ SCREEN: Sign Up ━━━
**URL / Route:** `/signup`
**Access:** Public
**Purpose:** Let a new landlord create an account.

**LAYOUT STRUCTURE:** Centered card (max-width ~440px) on a plain/branded background, single column form.

**CONTENT AND COMPONENTS:**
- Keystead logo (top, links to `/`)
- Heading "Create your account"
- Form fields: Full Name (text input), Email (email input), Password (password input with show/hide toggle), Confirm Password
- Password strength indicator (weak/medium/strong bar) under password field
- Terms checkbox: "I agree to the Terms of Service and Privacy Policy" (required)
- Primary button: "Create Account" (disabled until valid)
- Divider "or"
- OAuth button: "Continue with Google" (V2)
- Footer link: "Already have an account? Log in" → `/login`
- Inline field validation errors (red text under each field)
- Loading state: button shows spinner + "Creating account..." text, disabled

**FEATURES ON THIS SCREEN:** Landlord Signup (Email/Password) [MVP]; OAuth Login [V2].

**USER FLOWS:**
Flow: "Create account"
1. User fills Full Name, Email, Password, Confirm Password
2. User checks Terms checkbox
3. User clicks "Create Account"
4. System validates fields client-side (email format, password match/strength)
5. System calls `POST /auth/signup`
6. On success: account created, verification email sent, user redirected to `/verify-email`
7. On failure (e.g., email already exists): inline error shown under Email field ("An account with this email already exists")

**NAVIGATION FROM THIS SCREEN:** → `/login`, → `/verify-email` (on success), → `/` (logo)

**RESPONSIVE BEHAVIOUR:** Card remains centered and full-width minus 24px margin on mobile; all fields already stack vertically so no structural change needed.

---

━━━ SCREEN: Log In ━━━
**URL / Route:** `/login`
**Access:** Public
**Purpose:** Authenticate an existing user (any role) and route to the correct dashboard.

**LAYOUT STRUCTURE:** Same centered card pattern as Sign Up.

**CONTENT AND COMPONENTS:**
- Logo, heading "Log in to Keystead"
- Fields: Email, Password (show/hide toggle)
- "Remember me" checkbox
- "Forgot password?" link (right-aligned, near password field) → `/forgot-password`
- Primary button "Log In"
- Divider "or", "Continue with Google" (V2)
- Footer: "Don't have an account? Sign up" → `/signup`
- Inline error banner at top of form for invalid credentials ("Incorrect email or password")

**FEATURES ON THIS SCREEN:** Login (Email/Password) [MVP], Remember Me [MVP], OAuth Login [V2].

**USER FLOWS:**
Flow: "Log in"
1. User enters email + password
2. User clicks "Log In"
3. System calls `POST /auth/login`
4. On success: token stored, `GET /auth/me` fetched, user redirected based on role — Landlord/PM → `/dashboard`, Tenant → `/portal`
5. On failure: error banner shown, password field cleared, focus returns to email

Error case: unverified email → redirected to `/verify-email` with a message instead of dashboard.

**NAVIGATION FROM THIS SCREEN:** → `/forgot-password`, → `/signup`, → `/dashboard` or `/portal` (on success)

**RESPONSIVE BEHAVIOUR:** Identical structural pattern to Sign Up at all breakpoints.

---

━━━ SCREEN: Forgot Password ━━━
**URL / Route:** `/forgot-password`
**Access:** Public
**Purpose:** Let a user request a password reset email.

**LAYOUT STRUCTURE:** Centered card, single column.

**CONTENT AND COMPONENTS:** Logo, heading "Reset your password", explanatory text, Email input, primary button "Send Reset Link", back link "Back to log in" → `/login`.

**FEATURES ON THIS SCREEN:** Forgot Password / Reset Flow [MVP].

**USER FLOWS:**
Flow: "Request reset link"
1. User enters email, clicks "Send Reset Link"
2. System calls `POST /auth/forgot-password`
3. Regardless of whether email exists (security best practice), screen transitions to a confirmation state: "If an account exists for this email, a reset link has been sent."

**NAVIGATION FROM THIS SCREEN:** → `/login`

**RESPONSIVE BEHAVIOUR:** Same centered card pattern, no structural changes across breakpoints.

---

━━━ SCREEN: Reset Password ━━━
**URL / Route:** `/reset-password?token=xxx`
**Access:** Public (valid token required)
**Purpose:** Let a user set a new password from the emailed link.

**LAYOUT STRUCTURE:** Centered card, single column.

**CONTENT AND COMPONENTS:** Logo, heading "Set a new password", New Password field, Confirm Password field, password strength indicator, primary button "Reset Password".

**FEATURES ON THIS SCREEN:** Forgot Password / Reset Flow [MVP].

**USER FLOWS:**
Flow: "Set new password"
1. Page loads, validates token via URL param
2. User enters new password twice
3. User clicks "Reset Password"
4. System calls `POST /auth/reset-password`
5. On success: success message shown + auto-redirect to `/login` after 3 seconds, or immediate "Go to Login" button
Error case: expired/invalid token → screen shows "This link has expired. Request a new one" with a link back to `/forgot-password`.

**NAVIGATION FROM THIS SCREEN:** → `/login`, → `/forgot-password` (on error)

**RESPONSIVE BEHAVIOUR:** Same pattern across breakpoints.

---

━━━ SCREEN: Verify Email ━━━
**URL / Route:** `/verify-email`
**Access:** Authenticated, unverified users
**Purpose:** Prompt the user to check their inbox and confirm their email before continuing.

**LAYOUT STRUCTURE:** Centered card, single column.

**CONTENT AND COMPONENTS:** Envelope illustration, heading "Verify your email", text explaining a link was sent to [user's email], "Resend Email" button (rate-limited, disabled for 60s after click with countdown), "Log Out" link.

**FEATURES ON THIS SCREEN:** Email Verification [MVP].

**USER FLOWS:**
Flow: "Resend verification"
1. User clicks "Resend Email"
2. System calls resend endpoint, button disables with 60s countdown, toast confirms "Email sent"

Flow: "Verification completes" (user clicks emailed link in a new tab)
1. Link opens `/verify-email?token=xxx` in a new context
2. System verifies token, redirects to `/dashboard` or `/portal` with a success toast

**NAVIGATION FROM THIS SCREEN:** → `/login` (after logout), → `/dashboard`/`/portal` (post-verification)

**RESPONSIVE BEHAVIOUR:** Same centered pattern at all breakpoints.

---

━━━ SCREEN: Accept Invite ━━━
**URL / Route:** `/accept-invite?token=xxx`
**Access:** Public (valid invite token required)
**Purpose:** Let an invited Tenant or Property Manager activate their account.

**LAYOUT STRUCTURE:** Centered card, single column.

**CONTENT AND COMPONENTS:** Logo, heading personalized with context ("You've been invited to manage [Property Name]" or "You've been invited as a tenant of [Unit/Property]"), read-only display of email (pre-filled from invite), Password field, Confirm Password field, primary button "Activate Account".

**FEATURES ON THIS SCREEN:** Invite-Based Account Creation [MVP].

**USER FLOWS:**
Flow: "Accept invite"
1. Page loads, validates token, displays invite context (property/unit name, inviter)
2. User sets password, confirms it
3. User clicks "Activate Account"
4. System calls `POST /auth/accept-invite`
5. On success: user logged in automatically, redirected to onboarding-lite or directly to `/portal` (tenant) or `/dashboard` (PM)

Error case: expired/revoked invite → message "This invite is no longer valid. Contact your landlord for a new one," no form shown.

**NAVIGATION FROM THIS SCREEN:** → `/portal` or `/dashboard` (on success)

**RESPONSIVE BEHAVIOUR:** Same centered card pattern at all breakpoints.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION C: ONBOARDING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━ SCREEN: Onboarding Wizard ━━━
**URL / Route:** `/onboarding`
**Access:** Landlord (first login only, shown once)
**Purpose:** Guide a brand-new landlord through creating their first property, unit, and tenant invite.

**LAYOUT STRUCTURE:** Centered card with a horizontal step progress indicator at top (3 steps), single-column form content that changes per step, nav buttons ("Back"/"Next"/"Skip for now") at bottom.

**CONTENT AND COMPONENTS:**
- Step indicator: "1. Add Property → 2. Add Unit → 3. Invite Tenant" with current step highlighted
- Step 1: Property form (Name, Address, City, State, Zip, Type dropdown)
- Step 2: Unit form (Unit Number, Bedrooms, Bathrooms, Sq Ft, Base Rent)
- Step 3: Invite Tenant form (Tenant Name, Email) OR "Skip — I'll invite tenants later" link
- "Skip for now" link visible on every step, exits wizard directly to `/dashboard`

**FEATURES ON THIS SCREEN:** Onboarding Wizard [MVP], Create Property [MVP], Add Unit [MVP], Invite-Based Account Creation [MVP].

**USER FLOWS:**
Flow: "Complete onboarding"
1. User fills Step 1 property form, clicks "Next" → `POST /properties`
2. Step 2 pre-populated with the new property; user fills unit form, clicks "Next" → `POST /properties/:id/units`
3. Step 3: user enters tenant email/name, clicks "Finish & Invite" → `POST /leases` flow or a lightweight invite call; invite email sent
4. System redirects to `/dashboard` with a success toast: "You're all set up!"

Flow: "Skip onboarding"
1. User clicks "Skip for now" on any step
2. Redirects immediately to `/dashboard` (empty state shown there)

**NAVIGATION FROM THIS SCREEN:** → `/dashboard` (on completion or skip)

**RESPONSIVE BEHAVIOUR:**
- Tablet: card narrows slightly, same structure.
- Mobile: step indicator becomes a simple "Step 1 of 3" text label instead of full horizontal stepper; form fields already stacked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION D: LANDLORD / PROPERTY MANAGER APP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Shared app shell for this section:** Left sidebar (logo, nav items: Dashboard, Properties, Leases, Payments, Maintenance, Tenants, Applications*, Vendors*, Messages*, Team, Reports; collapsible), top bar (search — V2, notification bell, user avatar menu with Settings/Logout). PM sees same shell but scoped data and no "Team" nav item.

*(V2 items marked with asterisk in nav — hidden in MVP)*

---

━━━ SCREEN: Landlord Dashboard ━━━
**URL / Route:** `/dashboard`
**Access:** Landlord, Property Manager
**Purpose:** Give an at-a-glance view of portfolio health.

**LAYOUT STRUCTURE:** Dashboard grid: top row of 4 summary stat cards, second row split into a two-column layout (left: larger content like recent activity/charts, right: upcoming/alerts panel), full-width table section below.

**CONTENT AND COMPONENTS:**
- Header: "Welcome back, [First Name]" + current date
- Stat cards (4): Total Units (with occupied/vacant breakdown), Occupancy Rate (%), Monthly Income Collected vs. Expected (progress bar), Open Maintenance Tickets (count, red if >0)
- Income vs. Expected chart (bar or donut) — V2 polish, MVP can show as a simple stat with progress bar
- "Upcoming" panel: list of leases expiring in next 60 days (name, unit, date), each row clickable
- "Recent Activity" panel: latest 5 events (payment received, ticket submitted, lease signed) with icons and timestamps
- "Open Maintenance Tickets" table: unit, title, priority badge, status badge, submitted date — top 5, "View All" link → `/maintenance`
- Empty state (brand-new account with no properties): centered illustration + "You haven't added any properties yet" + "Add Your First Property" button → `/properties/new`
- Loading state: skeleton cards for stats, skeleton rows for tables

**FEATURES ON THIS SCREEN:** Landlord Dashboard [MVP], Lease Expiration Alerts [MVP], Property Manager Dashboard (same screen, scoped) [MVP].

**USER FLOWS:**
Flow: "Jump to a ticket from dashboard"
1. User clicks a row in the Open Tickets table
2. Navigates to `/maintenance/:id`

Flow: "Jump to expiring lease"
1. User clicks a row in Upcoming panel
2. Navigates to `/leases/:id`

**NAVIGATION FROM THIS SCREEN:** → `/properties`, `/leases/:id`, `/maintenance`, `/maintenance/:id`, `/properties/new` (empty state)

**RESPONSIVE BEHAVIOUR:**
- Tablet: stat cards become 2x2 grid, two-column section stacks to single column.
- Mobile: sidebar collapses to bottom nav bar (icons only: Dashboard, Properties, Payments, Maintenance, More); stat cards stack full-width vertically; tables convert to stacked cards.

---

━━━ SCREEN: Properties List ━━━
**URL / Route:** `/properties`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** Browse and manage all properties in the portfolio.

**LAYOUT STRUCTURE:** Header bar (title + "Add Property" button) + filter/sort bar + grid or table of property cards.

**CONTENT AND COMPONENTS:**
- Page header: "Properties" heading, "+ Add Property" primary button (top right)
- Filter/sort bar: search input (filter by name/address — V2), sort dropdown (Name, Occupancy, Income)
- View toggle: Grid/Table (V2)
- Property cards (grid, default view): cover photo (or placeholder), property name, address, unit count, occupancy badge (e.g., "4/5 occupied"), monthly income figure — entire card clickable
- Empty state: illustration + "No properties yet" + "Add Your First Property" button
- Loading state: skeleton cards matching grid layout

**FEATURES ON THIS SCREEN:** Property List View [MVP], Create Property [MVP], Filters and Sorting [MVP].

**USER FLOWS:**
Flow: "Add a property"
1. User clicks "+ Add Property"
2. Navigates to `/properties/new` (or opens modal — recommend full screen for a multi-field form)

Flow: "View a property"
1. User clicks a property card
2. Navigates to `/properties/:id`

**NAVIGATION FROM THIS SCREEN:** → `/properties/new`, → `/properties/:id`

**RESPONSIVE BEHAVIOUR:**
- Tablet: grid becomes 2 columns.
- Mobile: grid becomes single column, cards full-width; "Add Property" button becomes a floating action button (FAB) or moves into a sticky bottom bar.

---

━━━ SCREEN: Add / Edit Property ━━━
**URL / Route:** `/properties/new`, `/properties/:id/edit`
**Access:** Landlord (create/edit), PM (edit only, if permitted)
**Purpose:** Create a new property or update an existing one's details.

**LAYOUT STRUCTURE:** Centered form card (or full-width form on a dedicated page), single column, grouped field sections.

**CONTENT AND COMPONENTS:**
- Page header: "Add Property" or "Edit Property" + Cancel link (top left) + Save button (top right, sticky)
- Section "Basic Info": Property Name, Property Type (dropdown: Single-Family, Multi-Unit, Apartment Complex, Condo)
- Section "Address": Address Line 1, Address Line 2, City, State (dropdown), Zip Code
- Section "Currency" (V2): Currency dropdown (default USD)
- Section "Photo" (V2): drag-and-drop image upload with preview
- Delete Property button (edit mode only, danger style, at bottom, opens confirmation modal)

**FEATURES ON THIS SCREEN:** Create Property [MVP], Edit Property Details [MVP], Delete Property [MVP], Property Photo Upload [V2].

**USER FLOWS:**
Flow: "Create property"
1. User fills all required fields
2. User clicks "Save"
3. System validates, calls `POST /properties`
4. On success: redirects to `/properties/:id` (new property detail) with success toast
Error case: validation errors shown inline; API failure shows a toast + form remains filled

Flow: "Delete property"
1. User clicks "Delete Property" (edit mode)
2. Confirmation modal opens: "Delete [Property Name]? This cannot be undone." with Cancel/Delete buttons
3. If property has active leases, Delete is disabled with a message: "Cannot delete — this property has active leases"
4. User confirms → `DELETE /properties/:id` → redirects to `/properties` with toast

**NAVIGATION FROM THIS SCREEN:** → `/properties/:id` (on save), → `/properties` (on cancel/delete)

**RESPONSIVE BEHAVIOUR:** Form is single column at all breakpoints already; on mobile, Save button becomes a sticky bottom bar button instead of top-right.

---

━━━ SCREEN: Property Detail ━━━
**URL / Route:** `/properties/:id`
**Access:** Landlord, Property Manager (if assigned)
**Purpose:** Central hub for one property — its units, tenants, and financial summary.

**LAYOUT STRUCTURE:** Header (property name, address, edit/archive actions) + stat strip + tabbed content area (Units / Financials / Activity — V2 / Listings-leads — V2).

**CONTENT AND COMPONENTS:**
- Header: cover photo banner (if set), property name (H1), full address, "Edit" button, "..." overflow menu (Archive, Delete)
- Stat strip: Unit Count, Occupancy Rate, Monthly Income (collected/expected), Open Tickets — 4 small stat cards
- Tabs: "Units" (default), "Financials", "Leads" (V2, only if any listings exist)
- Units tab: table/card list of all units — unit number, beds/baths, status badge, current tenant name (or "Vacant"), current rent, "..." menu (Edit, Delete) per row; "+ Add Unit" button
- Financials tab: payment history filtered to this property's leases, expense list (V2), simple income/expense summary
- Empty state (no units yet): "No units added yet" + "Add Your First Unit" button

**FEATURES ON THIS SCREEN:** Property Detail Page [MVP], Add Unit to Property [MVP], Unit List with Filters [MVP], Archive Property [V2], Basic Expense Tracking [V2].

**USER FLOWS:**
Flow: "Add a unit"
1. User clicks "+ Add Unit"
2. Modal opens with unit form (Unit Number, Bedrooms, Bathrooms, Sq Ft, Base Rent)
3. User fills fields, clicks "Save"
4. System calls `POST /properties/:propertyId/units`, modal closes, new unit appears in table, toast confirms

Flow: "View a unit"
1. User clicks a unit row
2. Navigates to `/units/:id`

**NAVIGATION FROM THIS SCREEN:** → `/properties/:id/edit`, → `/units/:id`, → `/properties` (breadcrumb back)

**RESPONSIVE BEHAVIOUR:**
- Tablet: stat strip becomes 2x2 grid.
- Mobile: stat strip becomes horizontally scrollable row of cards; units table becomes stacked cards; tabs become a horizontal scrollable pill selector.

---

━━━ SCREEN: Unit Detail ━━━
**URL / Route:** `/units/:id`
**Access:** Landlord, Property Manager (if assigned)
**Purpose:** Full detail on one unit — current lease/tenant, history, maintenance.

**LAYOUT STRUCTURE:** Header (unit number, property breadcrumb, status badge, edit action) + two-column layout (left: current lease card + tenant info; right: quick stats) + tabbed history section (Lease History, Maintenance History).

**CONTENT AND COMPONENTS:**
- Breadcrumb: Properties > [Property Name] > Unit [Number]
- Header: "Unit [Number]" heading, status badge (Vacant/Occupied/Maintenance), "Edit" button
- Current Lease card (if occupied): tenant name/avatar (links to tenant detail), rent amount, lease dates, "View Lease" button → `/leases/:id`; if vacant: "No active lease" + "Create Lease" button → `/leases/new?unitId=`
- Unit specs card: bedrooms, bathrooms, sq ft, base rent
- Photo gallery (V2)
- Tabs: "Lease History" (past leases table: tenant, dates, status), "Maintenance History" (past tickets: title, date resolved)
- Empty states per tab ("No past leases for this unit")

**FEATURES ON THIS SCREEN:** Unit Detail Page [MVP], Edit Unit Details [MVP], Lease History per Unit [MVP], Maintenance History per Unit [MVP], Unit Photo Gallery [V2].

**USER FLOWS:**
Flow: "Create a lease for a vacant unit"
1. User clicks "Create Lease"
2. Navigates to `/leases/new?unitId=:id` with unit pre-selected

**NAVIGATION FROM THIS SCREEN:** → `/properties/:id` (breadcrumb), → `/leases/:id`, → `/leases/new`, → `/tenants/:id`, → `/maintenance/:id`

**RESPONSIVE BEHAVIOUR:**
- Tablet: two-column becomes single column, current lease card first.
- Mobile: same single column; tabs become horizontal scroll pills.

---

━━━ SCREEN: Leases List ━━━
**URL / Route:** `/leases`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** View and manage all leases across the portfolio.

**LAYOUT STRUCTURE:** Header (title + "+ Create Lease") + filter bar + table.

**CONTENT AND COMPONENTS:**
- Filter bar: Status filter (All/Active/Expiring Soon/Expired/Terminated), Property filter dropdown, search by tenant name
- Table columns: Tenant Name, Unit/Property, Rent Amount, Start–End Date, Status Badge, Balance (overdue amount if any, red), row-level "..." menu (View, Terminate, Renew)
- Empty state: "No leases yet" + "Create Your First Lease" button
- Loading: skeleton table rows

**FEATURES ON THIS SCREEN:** Lease Status Badge [MVP], Filters and Sorting [MVP], Create Lease [MVP], Lease Expiration Alerts [MVP] (visual highlighting of expiring rows).

**USER FLOWS:**
Flow: "Create lease"
1. User clicks "+ Create Lease" → navigates to `/leases/new`

Flow: "View lease"
1. User clicks a table row → navigates to `/leases/:id`

**NAVIGATION FROM THIS SCREEN:** → `/leases/new`, → `/leases/:id`

**RESPONSIVE BEHAVIOUR:**
- Tablet: table remains but horizontally scrollable if needed.
- Mobile: table converts to stacked cards, each showing tenant, unit, status, and balance with a "View" chevron.

---

━━━ SCREEN: Create Lease ━━━
**URL / Route:** `/leases/new?unitId=(optional)`
**Access:** Landlord, Property Manager
**Purpose:** Create a new lease, assigning/inviting a tenant to a unit.

**LAYOUT STRUCTURE:** Multi-section single-column form on a full page (not modal, given field count).

**CONTENT AND COMPONENTS:**
- Header: "Create Lease", Cancel link, "Create Lease" submit button (sticky)
- Section "Unit": Unit selector dropdown (grouped by property), pre-filled if `unitId` param present; shows unit summary card once selected
- Section "Tenant": radio choice "Invite a new tenant" vs. "Select existing tenant" (if reassigning); Name + Email fields (if inviting)
- Section "Lease Terms": Start Date picker, End Date picker, Rent Amount ($ input), Rent Due Day (dropdown 1–28), Deposit Amount
- Section "Late Fees": toggle "Enable late fees", if on: Late Fee Type (Flat/Percent radio), Amount, Grace Period (days input)
- Info banner: "An email invite will be sent to the tenant once this lease is created"

**FEATURES ON THIS SCREEN:** Create Lease [MVP], Automated Late Fee Calculation config [MVP], Invite-Based Account Creation (triggered) [MVP].

**USER FLOWS:**
Flow: "Create lease with new tenant"
1. User selects unit
2. User selects "Invite a new tenant," enters name/email
3. User fills lease terms and late fee settings
4. User clicks "Create Lease"
5. System validates (end date after start date, rent > 0), calls `POST /leases`
6. On success: unit status updates to Occupied, tenant invite email sent, redirects to `/leases/:id` with toast "Lease created and invite sent"

Error case: unit already has an active lease → inline error at Unit field: "This unit already has an active lease."

**NAVIGATION FROM THIS SCREEN:** → `/leases/:id` (on save), → `/leases` (on cancel)

**RESPONSIVE BEHAVIOUR:** Single column form works unchanged down to mobile; sticky submit button becomes full-width bottom bar on mobile.

---

━━━ SCREEN: Lease Detail ━━━
**URL / Route:** `/leases/:id`
**Access:** Landlord, Property Manager (if assigned)
**Purpose:** Full view of one lease — terms, tenant, payment ledger, document.

**LAYOUT STRUCTURE:** Header (tenant name, unit/property, status badge, action buttons) + two-column body (left: lease terms + document; right: payment ledger table full width below on smaller screens).

**CONTENT AND COMPONENTS:**
- Header: Tenant name (H1, links to tenant detail), unit/property subtitle, status badge, "Edit Terms" button, "..." menu (Terminate Lease, Renew Lease)
- Left column: "Lease Terms" card (start/end date, rent, due day, deposit, late fee settings), "Document" card (lease PDF thumbnail/link, "Download PDF" button, signature status indicators — V2: "Signed by Landlord ✓ / Awaiting Tenant Signature")
- Right/below: "Payment Ledger" table — date due, amount, type, method, status badge, paid date; "+ Record Payment" button above table; running balance summary at top of table
- Empty state for ledger before first charge exists: "No payments yet — rent charges generate automatically each month"

**FEATURES ON THIS SCREEN:** Edit Lease Terms [MVP], Terminate Lease Early [MVP], Lease Renewal Flow [MVP], Auto-Generate Lease PDF [MVP], Record Manual Payment [MVP], Payment History/Ledger [MVP], In-App E-Signature [V2].

**USER FLOWS:**
Flow: "Record a manual payment"
1. User clicks "+ Record Payment"
2. Modal opens (see Record Manual Payment Modal screen below)
3. On submit, ledger table refreshes with new row, running balance updates, toast confirms

Flow: "Terminate lease"
1. User clicks "..." → "Terminate Lease"
2. Confirmation modal: End Date picker (defaults today), Reason text field, Cancel/Confirm buttons
3. On confirm → `POST /leases/:id/terminate`, status badge updates to "Terminated," unit status updates to Vacant, toast confirms

**NAVIGATION FROM THIS SCREEN:** → `/tenants/:id`, → `/leases/:id/document` (opens/downloads PDF), → `/leases` (breadcrumb)

**RESPONSIVE BEHAVIOUR:**
- Tablet: two-column collapses to single column, terms card first, ledger table below.
- Mobile: same single column; ledger table becomes stacked list of payment rows (date/amount/status per card).

---

━━━ MODAL: Record Manual Payment ━━━
**Access:** Landlord, Property Manager
**Purpose:** Log a cash/check rent payment against a lease.

**LAYOUT STRUCTURE:** Centered modal dialog, single column form.

**CONTENT AND COMPONENTS:** Modal title "Record Payment," Amount field (pre-filled with rent amount, editable for partial payment — V2), Payment Method dropdown (Cash, Check, Other), Payment Type dropdown (Rent, Late Fee, Deposit, Other), Date Paid picker (defaults today), Notes textarea (optional), Cancel/Save buttons.

**FEATURES ON THIS SCREEN:** Record Manual Payment [MVP], Partial Payment Support [V2].

**USER FLOWS:**
Flow: "Save manual payment"
1. User fills amount, method, date
2. Clicks "Save"
3. System calls `POST /leases/:leaseId/payments/manual`
4. Modal closes, ledger refreshes, toast "Payment recorded"

**NAVIGATION FROM THIS SCREEN:** Closes back to Lease Detail.

**RESPONSIVE BEHAVIOUR:** On mobile, modal becomes a full-screen sheet sliding up from bottom.

---

━━━ SCREEN: Payments Overview ━━━
**URL / Route:** `/payments`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** Portfolio-wide view of all payments/income for reconciliation.

**LAYOUT STRUCTURE:** Header (title + Export button) + filter bar + summary stat row + table.

**CONTENT AND COMPONENTS:**
- Filter bar: Date range picker, Property filter, Status filter (Paid/Overdue/Pending)
- Stat row: Total Collected (this month), Total Overdue, Total Expected
- Table: Date Due, Tenant, Property/Unit, Amount, Method, Status Badge, row click → `/leases/:id`
- "Export CSV" button (top right) → triggers download
- Empty state: "No payments recorded yet"

**FEATURES ON THIS SCREEN:** Payment Export (CSV) [MVP], Overdue Payment Flagging [MVP], Filters and Sorting [MVP].

**USER FLOWS:**
Flow: "Export payments"
1. User sets filters (optional)
2. Clicks "Export CSV"
3. System calls export endpoint, browser downloads file, toast confirms

**NAVIGATION FROM THIS SCREEN:** → `/leases/:id` (row click)

**RESPONSIVE BEHAVIOUR:** Table → stacked cards on mobile; filter bar collapses into a "Filters" button opening a bottom sheet.

---

━━━ SCREEN: Maintenance Queue ━━━
**URL / Route:** `/maintenance`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** Manage all maintenance requests across the portfolio.

**LAYOUT STRUCTURE:** Header + filter/sort bar + kanban-style columns (Open / In Progress / Resolved) OR table view toggle.

**CONTENT AND COMPONENTS:**
- Filter bar: Property filter, Priority filter, Status filter, Sort (Newest, Priority, Property)
- Default view: table — Title, Unit/Property, Tenant, Priority badge, Status badge, Submitted Date, row click → detail
- Alternative kanban view (V2 nice-to-have): drag cards between status columns
- Empty state: "No maintenance requests" + illustration

**FEATURES ON THIS SCREEN:** Maintenance Request Queue [MVP], Filters and Sorting [MVP], Priority Levels [MVP].

**USER FLOWS:**
Flow: "Open a ticket"
1. User clicks a row → navigates to `/maintenance/:id`

**NAVIGATION FROM THIS SCREEN:** → `/maintenance/:id`

**RESPONSIVE BEHAVIOUR:** Mobile: table → stacked cards with priority/status badges prominent; kanban view not offered on mobile (table only).

---

━━━ SCREEN: Maintenance Detail (Landlord/PM view) ━━━
**URL / Route:** `/maintenance/:id`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** View full ticket detail, update status, and communicate with the tenant.

**LAYOUT STRUCTURE:** Header (title, unit/property, priority/status badges) + two-column: left main content (description, photos, comment thread), right sidebar (status control, assign, metadata).

**CONTENT AND COMPONENTS:**
- Header: ticket title (H1), breadcrumb (Maintenance > [Unit]), priority badge, status badge
- Left: Description text block, Photo gallery (thumbnails, click to enlarge in lightbox), Comment thread (chronological, avatar + name + timestamp + text per comment), comment input box at bottom with "Post Comment" button
- Right sidebar: Status dropdown (Open/In Progress/Resolved/Closed — changing triggers tenant notification), Assign To dropdown (PM or self) [V2: + Vendor link], Estimated Resolution Date picker [V2], Submitted by (tenant name/link), Submitted date, Unit link
- Empty state for comments: "No comments yet — start the conversation"

**FEATURES ON THIS SCREEN:** Update Ticket Status [MVP], Maintenance Comment Thread [MVP], Photo Upload on Ticket [MVP], Assign Ticket [V2], Estimated Resolution Date [V2].

**USER FLOWS:**
Flow: "Update ticket status"
1. User changes Status dropdown
2. System calls `PATCH /maintenance-requests/:id/status`
3. Badge updates immediately, tenant notified via email + in-app notification, toast confirms

Flow: "Add a comment"
1. User types in comment box, clicks "Post Comment"
2. Comment appears at bottom of thread instantly (optimistic UI), `POST /maintenance-requests/:id/comments` fires

**NAVIGATION FROM THIS SCREEN:** → `/units/:id` (unit link), → `/tenants/:id` (submitter link), → `/maintenance` (breadcrumb)

**RESPONSIVE BEHAVIOUR:**
- Tablet: two-column becomes single column, sidebar content moves below description.
- Mobile: same; photo gallery becomes horizontally scrollable strip; comment input becomes sticky at bottom of screen.

---

━━━ SCREEN: Tenant Directory ━━━
**URL / Route:** `/tenants`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** Browse all current and past tenants.

**LAYOUT STRUCTURE:** Header + search bar + table.

**CONTENT AND COMPONENTS:** Search input (name/email), table columns: Avatar/Name, Unit/Property, Lease Status badge, Balance, Contact (phone/email icons), row click → detail. Empty state: "No tenants yet."

**FEATURES ON THIS SCREEN:** Tenant Directory [MVP].

**USER FLOWS:**
Flow: "View tenant" — click row → `/tenants/:id`

**NAVIGATION FROM THIS SCREEN:** → `/tenants/:id`

**RESPONSIVE BEHAVIOUR:** Mobile: table → stacked cards with avatar, name, unit, balance visible.

---

━━━ SCREEN: Tenant Detail ━━━
**URL / Route:** `/tenants/:id`
**Access:** Landlord, Property Manager (scoped)
**Purpose:** View one tenant's full profile, lease, and history.

**LAYOUT STRUCTURE:** Header (avatar, name, contact info) + two-column (left: current lease summary + contact card; right: payment/maintenance history tabs).

**CONTENT AND COMPONENTS:** Header with avatar, full name, email, phone, "Message" button [V2]. Left: current lease card (unit, rent, dates, link to full lease), emergency contact info. Right: tabs "Payment History" / "Maintenance History" with respective tables.

**FEATURES ON THIS SCREEN:** Tenant Directory (detail view) [MVP], Direct In-App Messaging entry point [V2].

**USER FLOWS:**
Flow: "View lease" — click lease card → `/leases/:id`
Flow: "Message tenant" [V2] — click "Message" → `/messages/:leaseId`

**NAVIGATION FROM THIS SCREEN:** → `/leases/:id`, → `/messages/:leaseId` [V2], → `/tenants` (breadcrumb)

**RESPONSIVE BEHAVIOUR:** Two-column → single column on tablet/mobile; tabs become horizontal scroll pills.

---

━━━ SCREEN: Team (Property Managers) ━━━
**URL / Route:** `/team`
**Access:** Landlord only
**Purpose:** Manage delegated property manager access.

**LAYOUT STRUCTURE:** Header (title + "+ Invite Manager") + table.

**CONTENT AND COMPONENTS:** Table: PM Name/Email, Assigned Properties (list/count), Status badge (Pending/Active/Revoked), "..." menu (Edit Access, Revoke). Empty state: "You haven't added any property managers."

**FEATURES ON THIS SCREEN:** Invite Property Manager [MVP], Property Manager Scoped Access management [MVP], Revoke Property Manager Access [MVP].

**USER FLOWS:**
Flow: "Invite a PM"
1. Click "+ Invite Manager" → modal opens
2. Fill Name, Email, select Properties (multi-select checklist)
3. Click "Send Invite" → `POST /properties/:id/invite-manager` (per property) → toast confirms, row appears with Pending status

Flow: "Revoke access"
1. Click "..." → "Revoke" → confirmation modal → confirm → status updates to Revoked, PM loses access immediately

**NAVIGATION FROM THIS SCREEN:** Stays on page (modal-driven).

**RESPONSIVE BEHAVIOUR:** Mobile: table → stacked cards; invite modal becomes full-screen sheet.

---

━━━ SCREEN: Reports / Financials ━━━
**URL / Route:** `/reports`
**Access:** Landlord only
**Purpose:** Portfolio-wide financial summary and export.

**LAYOUT STRUCTURE:** Header (title + date range picker) + stat row + charts section + export options.

**CONTENT AND COMPONENTS:** Date range selector, stat cards (Total Income, Total Expenses [V2], Net [V2], Delinquency Rate), Income by Property chart (bar, V2), Income Trend chart (line, V2), "Export Accounting CSV" button [V2].

**FEATURES ON THIS SCREEN:** Financial Reports Summary [MVP], Occupancy & Income Charts [V2], Accounting Export [V2].

**USER FLOWS:**
Flow: "Export accounting data" [V2]
1. Set date range, click "Export Accounting CSV"
2. File downloads in accountant-ready format, toast confirms

**NAVIGATION FROM THIS SCREEN:** None (terminal report page).

**RESPONSIVE BEHAVIOUR:** Charts stack vertically on tablet/mobile; stat cards go to 2x2 grid then single column.

---

━━━ SCREEN: Account Settings ━━━
**URL / Route:** `/settings/account`
**Access:** Landlord, Property Manager, Tenant (shared layout, different fields shown)
**Purpose:** Manage personal profile and security.

**LAYOUT STRUCTURE:** Settings shell with left sub-nav (Account, Notifications, Security — tabs) + right content panel, single column form.

**CONTENT AND COMPONENTS:** Avatar upload [V2], Full Name, Email (read-only or with re-verify flow), Phone, Language dropdown [V2], "Save Changes" button. Security tab: Change Password form, 2FA toggle [V2], Active Sessions list [V2]. Danger zone (Landlord only): "Delete Account" button [V2].

**FEATURES ON THIS SCREEN:** Profile Management [MVP], Change Password [MVP], Avatar Upload [V2], 2FA [V2], Session Management [V2], Account Deletion [V2], Language Preference [V2].

**USER FLOWS:**
Flow: "Update profile"
1. Edit fields, click "Save Changes" → `PATCH` profile endpoint → toast confirms

**NAVIGATION FROM THIS SCREEN:** Tabs to Notifications settings, Security settings (same shell, no full navigation).

**RESPONSIVE BEHAVIOUR:** Left sub-nav becomes a horizontal tab bar on mobile; form remains single column.

---

━━━ SCREEN: Notification Settings ━━━
**URL / Route:** `/settings/notifications`
**Access:** All authenticated roles
**Purpose:** Control which notifications a user receives and how.

**LAYOUT STRUCTURE:** Same settings shell, right panel is a list of toggle rows grouped by category.

**CONTENT AND COMPONENTS:** Grouped toggle list — e.g., "Payments" (Payment received, Rent due reminder, Overdue alerts) with In-App/Email checkboxes per row [V2 for granular]; MVP: single global "Email Notifications" master toggle.

**FEATURES ON THIS SCREEN:** Notification Preferences [MVP], Notification Preferences per Category [V2].

**USER FLOWS:**
Flow: "Toggle notification" — click toggle → auto-saves, small inline confirmation checkmark appears.

**NAVIGATION FROM THIS SCREEN:** Tabs back to Account/Security.

**RESPONSIVE BEHAVIOUR:** Toggle rows remain single column at all sizes; touch targets sized for mobile.

---

━━━ SCREEN: Notifications Panel ━━━
**URL / Route:** Overlay/dropdown triggered from bell icon in top bar (no dedicated route; optionally `/notifications` as a full page fallback on mobile)
**Access:** All authenticated roles
**Purpose:** Quick access to recent notifications.

**LAYOUT STRUCTURE:** Dropdown panel anchored under the bell icon, scrollable list, "Mark all as read" link at top.

**CONTENT AND COMPONENTS:** List of notification rows (icon, message, relative timestamp, unread dot), "Mark all as read" link, "View All" link at bottom (routes to `/notifications` full page), empty state "You're all caught up."

**FEATURES ON THIS SCREEN:** In-App Notification Bell/Center [MVP], Mark Notification Read/Unread [MVP], Real-Time Delivery [V2].

**USER FLOWS:**
Flow: "Read a notification" — click row → marks as read, navigates to the relevant screen (e.g., ticket, lease).

**NAVIGATION FROM THIS SCREEN:** → varies per notification type, → `/notifications` (full page)

**RESPONSIVE BEHAVIOUR:** On mobile, bell opens a full-screen panel instead of a dropdown.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION E: TENANT PORTAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Shared shell:** Mobile-first bottom tab bar (Home, Lease, Payments, Maintenance, More) on mobile; simplified top nav on desktop (logo, Home/Lease/Payments/Maintenance links, avatar menu).

---

━━━ SCREEN: Tenant Dashboard ━━━
**URL / Route:** `/portal`
**Access:** Tenant
**Purpose:** Give the tenant a quick view of what they owe and any open issues.

**LAYOUT STRUCTURE:** Single column, stacked cards.

**CONTENT AND COMPONENTS:**
- Greeting header: "Hi, [First Name]"
- "Current Balance" card: amount due, due date, prominent "Pay Rent" button → `/portal/payments/pay`
- "Your Lease" summary card: unit/property, rent amount, lease end date, "View Lease" link
- "Open Maintenance Requests" card: count + list of up to 3 with status badges, "Submit a Request" button
- "Recent Activity" list: last few payments/status changes

**FEATURES ON THIS SCREEN:** Tenant Dashboard [MVP], Current Balance display [MVP], Overdue Payment Flagging [MVP].

**USER FLOWS:**
Flow: "Pay rent from dashboard" — click "Pay Rent" → `/portal/payments/pay`
Flow: "Submit maintenance from dashboard" — click "Submit a Request" → `/portal/maintenance/new`

**NAVIGATION FROM THIS SCREEN:** → `/portal/payments/pay`, → `/portal/lease`, → `/portal/maintenance`, → `/portal/maintenance/new`

**RESPONSIVE BEHAVIOUR:** Desktop: cards arrange in a 2-column grid. Mobile (primary target): full-width stacked cards, bottom tab bar always visible.

---

━━━ SCREEN: Tenant Lease View ━━━
**URL / Route:** `/portal/lease`
**Access:** Tenant
**Purpose:** View full lease terms and document.

**LAYOUT STRUCTURE:** Single column, stacked info cards.

**CONTENT AND COMPONENTS:** Lease Terms card (rent, dates, deposit, due day, late fee policy), Document card (PDF preview thumbnail, "Download Lease PDF" button), Signature status [V2] ("You signed on [date]" or "Signature required" banner with "Sign Now" button), Landlord/PM contact card (name, email, phone if provided).

**FEATURES ON THIS SCREEN:** Auto-Generate Lease PDF (view/download) [MVP], In-App E-Signature [V2].

**USER FLOWS:**
Flow: "Download lease" — click "Download Lease PDF" → file downloads
Flow: "Sign lease" [V2] — click "Sign Now" → navigates to `/portal/lease/sign`

**NAVIGATION FROM THIS SCREEN:** → `/portal/lease/sign` [V2]

**RESPONSIVE BEHAVIOUR:** Already single-column mobile-first; desktop simply adds max-width centering.

---

━━━ SCREEN: Lease Signature ━━━
**URL / Route:** `/portal/lease/sign` (tenant), `/leases/:id/sign` (landlord)
**Access:** Tenant, Landlord
**Purpose:** Capture an acknowledgment signature on the lease.

**LAYOUT STRUCTURE:** Single column: document summary at top, signature canvas below, disclosure text, action buttons.

**CONTENT AND COMPONENTS:** Lease summary (key terms recap), disclaimer text: "This is an electronic acknowledgment signature, not a certified legal e-signature," signature canvas pad (draw with mouse/finger), "Clear" button (resets canvas), "Type your name instead" toggle alternative, "Submit Signature" button (disabled until canvas has a mark), Cancel link.

**FEATURES ON THIS SCREEN:** In-App E-Signature Capture [V2], Signature Audit Trail [V2].

**USER FLOWS:**
Flow: "Sign lease"
1. User draws/types signature
2. Clicks "Submit Signature"
3. System captures image + timestamp + IP, calls `POST /leases/:id/sign`
4. Redirects back to Lease view with confirmation banner "Signed on [date]"

**NAVIGATION FROM THIS SCREEN:** → `/portal/lease` or `/leases/:id` (back on success/cancel)

**RESPONSIVE BEHAVIOUR:** Canvas resizes to fit viewport width; touch-drawing supported natively on mobile.

---

━━━ SCREEN: Tenant Payments ━━━
**URL / Route:** `/portal/payments`
**Access:** Tenant
**Purpose:** View payment history and current balance.

**LAYOUT STRUCTURE:** Single column: balance summary card at top, payment history list below.

**CONTENT AND COMPONENTS:** Balance card (amount due, due date, "Pay Now" button), payment history list (date, amount, status badge, method), each row expandable to show receipt download link. Empty state: "No payment history yet."

**FEATURES ON THIS SCREEN:** Payment History/Ledger (tenant view) [MVP], Payment Receipt PDF Download [MVP].

**USER FLOWS:**
Flow: "View receipt" — click a completed payment row → expands or navigates to receipt view/download.

**NAVIGATION FROM THIS SCREEN:** → `/portal/payments/pay`

**RESPONSIVE BEHAVIOUR:** Already mobile-first single column; desktop adds max-width.

---

━━━ SCREEN: Make a Payment ━━━
**URL / Route:** `/portal/payments/pay`
**Access:** Tenant
**Purpose:** Pay rent via Stripe (card or ACH).

**LAYOUT STRUCTURE:** Single column form/checkout flow.

**CONTENT AND COMPONENTS:** Amount due summary (read-only, pre-filled), Payment Method tabs (Card / Bank Transfer-ACH), Stripe Elements embedded card/ACH input, saved payment method selector (if one exists, with "Use a different method" option), "Pay $[amount]" primary button, security/trust microcopy ("Payments processed securely via Stripe"), loading state during processing (button shows spinner "Processing..."), success confirmation screen/state after payment.

**FEATURES ON THIS SCREEN:** Tenant Online Rent Payment (Stripe) [MVP], Payment Method Management [MVP], Payment Receipt Generation [MVP].

**USER FLOWS:**
Flow: "Pay rent"
1. User selects/confirms payment method
2. Clicks "Pay $[amount]"
3. System calls `POST /leases/:leaseId/payments/stripe-intent`, Stripe processes payment client-side
4. On success: screen transitions to a success state ("Payment Successful ✓" with receipt link), email receipt sent, redirects to `/portal/payments` after a few seconds or on button tap
Error case: card declined → inline error message under payment form, user can retry with a different method

**NAVIGATION FROM THIS SCREEN:** → `/portal/payments` (on success or cancel)

**RESPONSIVE BEHAVIOUR:** Mobile-first by design; Stripe Elements auto-adapts to viewport width.

---

━━━ SCREEN: Tenant Maintenance List ━━━
**URL / Route:** `/portal/maintenance`
**Access:** Tenant
**Purpose:** View and track own maintenance requests.

**LAYOUT STRUCTURE:** Header ("+ New Request" button) + list of ticket cards.

**CONTENT AND COMPONENTS:** List of ticket cards: title, priority badge, status badge, submitted date, thumbnail of first photo if any. Empty state: "No maintenance requests" + "Submit Your First Request" button.

**FEATURES ON THIS SCREEN:** Maintenance Request List (Tenant view) [MVP].

**USER FLOWS:**
Flow: "View ticket" — click card → `/portal/maintenance/:id`
Flow: "New request" — click "+ New Request" → `/portal/maintenance/new`

**NAVIGATION FROM THIS SCREEN:** → `/portal/maintenance/new`, → `/portal/maintenance/:id`

**RESPONSIVE BEHAVIOUR:** Already mobile-first stacked list; desktop caps width and centers content.

---

━━━ SCREEN: Submit Maintenance Request ━━━
**URL / Route:** `/portal/maintenance/new`
**Access:** Tenant
**Purpose:** Report a maintenance issue.

**LAYOUT STRUCTURE:** Single column form.

**CONTENT AND COMPONENTS:** Title input, Description textarea, Priority selector (Low/Medium/High/Urgent — visual chip selector), Photo upload (drag-and-drop or tap-to-capture on mobile, multiple photos, thumbnail previews with remove option), "Submit Request" button.

**FEATURES ON THIS SCREEN:** Submit Maintenance Request [MVP], Photo Upload on Ticket [MVP], Priority Levels [MVP].

**USER FLOWS:**
Flow: "Submit request"
1. User fills title, description, selects priority, optionally adds photos
2. Clicks "Submit Request"
3. System calls `POST /maintenance-requests` (+ photo uploads)
4. Redirects to `/portal/maintenance/:id` with success toast, landlord/PM notified via email + in-app

**NAVIGATION FROM THIS SCREEN:** → `/portal/maintenance/:id` (on success), → `/portal/maintenance` (on cancel)

**RESPONSIVE BEHAVIOUR:** Photo upload uses native camera capture on mobile; form remains single column at all sizes.

---

━━━ SCREEN: Maintenance Detail (Tenant view) ━━━
**URL / Route:** `/portal/maintenance/:id`
**Access:** Tenant (own tickets only)
**Purpose:** Track status and communicate about a specific request.

**LAYOUT STRUCTURE:** Single column: header with status, description/photos, comment thread, comment input.

**CONTENT AND COMPONENTS:** Status badge (large, prominent — visually shows progress e.g. a 4-step progress bar: Open → In Progress → Resolved → Closed), description text, photo gallery, comment thread (same component as landlord view), comment input box.

**FEATURES ON THIS SCREEN:** Maintenance Comment Thread [MVP], status tracking [MVP].

**USER FLOWS:**
Flow: "Add a comment" — same pattern as landlord-side comment flow.

**NAVIGATION FROM THIS SCREEN:** → `/portal/maintenance` (back)

**RESPONSIVE BEHAVIOUR:** Mobile-first; comment input sticky at bottom.

---

━━━ SCREEN: Tenant Account Settings ━━━
**URL / Route:** `/portal/settings`
**Access:** Tenant
**Purpose:** Manage personal profile, emergency contact, and notification preferences.

**LAYOUT STRUCTURE:** Single column, shares the same Settings component pattern as landlord Account Settings but with tenant-relevant fields only (adds Emergency Contact section).

**CONTENT AND COMPONENTS:** Profile fields (Name, Phone), Emergency Contact (Name, Phone, Relationship), Notification toggle, Change Password, Logout button.

**FEATURES ON THIS SCREEN:** Profile Management [MVP], Notification Preferences [MVP].

**USER FLOWS:** Same pattern as landlord Account Settings save flow.

**NAVIGATION FROM THIS SCREEN:** → `/login` (on logout)

**RESPONSIVE BEHAVIOUR:** Mobile-first single column; unchanged on desktop besides max-width.

---

━━━ SCREEN: Messages / Inbox [V2] ━━━
**URL / Route:** `/messages` (Landlord/PM), `/portal/messages` (Tenant)
**Access:** Landlord, Property Manager, Tenant
**Purpose:** List of conversation threads (one per lease).

**LAYOUT STRUCTURE:** List layout — thread rows with avatar, name, last message preview, timestamp, unread indicator.

**CONTENT AND COMPONENTS:** Thread list, unread bold styling, empty state "No messages yet."

**FEATURES ON THIS SCREEN:** Direct In-App Messaging [V2].

**USER FLOWS:** Flow: "Open thread" — click row → `/messages/:leaseId`

**NAVIGATION FROM THIS SCREEN:** → `/messages/:leaseId`

**RESPONSIVE BEHAVIOUR:** Mobile: full-screen list, tapping opens thread as a new full-screen view (not split-pane). Desktop (Landlord side): optional split-pane (list left, thread right).

---

━━━ SCREEN: Message Thread [V2] ━━━
**URL / Route:** `/messages/:leaseId`
**Access:** Landlord, Property Manager, Tenant (participants only)
**Purpose:** Send/receive messages tied to a specific lease.

**LAYOUT STRUCTURE:** Header (other participant's name/unit context) + scrollable message bubbles + input bar fixed at bottom.

**CONTENT AND COMPONENTS:** Message bubbles (sent right-aligned/accent color, received left-aligned/neutral), timestamps, read receipt indicator, text input + "Send" button.

**FEATURES ON THIS SCREEN:** Direct In-App Messaging [V2], Message Read Receipts [V2], Real-Time Sync [V2].

**USER FLOWS:** Flow: "Send message" — type, press Send/Enter → appears instantly (optimistic), `POST /leases/:leaseId/messages` fires, marks read on recipient open.

**NAVIGATION FROM THIS SCREEN:** → `/messages` (back)

**RESPONSIVE BEHAVIOUR:** Full-screen on mobile with back button in header; input bar respects mobile keyboard safe-area.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SECTION F: LISTINGS, APPLICATIONS & VENDORS (V2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

━━━ SCREEN: Create / Edit Listing [V2] ━━━
**URL / Route:** `/units/:unitId/listing`
**Access:** Landlord
**Purpose:** Build the public-facing page for a vacant unit.

**LAYOUT STRUCTURE:** Single column form + live preview panel (two-column on desktop).

**CONTENT AND COMPONENTS:** Description textarea (rich text or plain), Photo upload (multi, drag to reorder), Publish/Unpublish toggle, "Copy Public Link" button (visible once published), live preview card showing how it'll appear publicly.

**FEATURES ON THIS SCREEN:** Public Listing Page creation [V2], Listing Publish/Unpublish Toggle [V2].

**USER FLOWS:**
Flow: "Publish a listing"
1. User fills description, uploads photos
2. Toggles "Publish" on
3. Clicks "Save" → `POST/PATCH` listing endpoint, `POST /listings/:id/publish`
4. "Copy Public Link" becomes active, toast confirms

**NAVIGATION FROM THIS SCREEN:** → `/units/:unitId` (back), → public listing link (preview, opens new tab)

**RESPONSIVE BEHAVIOUR:** Two-column preview collapses to a "Preview" tab toggle on mobile instead of side-by-side.

---

━━━ SCREEN: Public Listing Page [V2] ━━━
**URL / Route:** `/listings/:id`
**Access:** Public (unauthenticated)
**Purpose:** Let prospective tenants view a vacant unit and express interest.

**LAYOUT STRUCTURE:** Marketing-style single column: photo gallery/carousel at top, details below, contact form at bottom.

**CONTENT AND COMPONENTS:** Photo carousel (large, swipeable), unit title (e.g., "2BR/1BA in [Property Name]"), rent amount (large, prominent), specs row (beds/baths/sqft), description text, "Interested? Contact the landlord" form (Name, Email, Phone, Message), "Submit Interest" button, Keystead footer branding.

**FEATURES ON THIS SCREEN:** Public Listing Page [V2], Listing Lead Capture Form [V2].

**USER FLOWS:**
Flow: "Submit interest"
1. Visitor fills contact form
2. Clicks "Submit Interest"
3. System calls `POST /public/listings/:id/leads`, form replaced with confirmation message "Thanks! The landlord will be in touch," landlord notified via email

**NAVIGATION FROM THIS SCREEN:** None (terminal public page; no login required or offered prominently).

**RESPONSIVE BEHAVIOUR:** Mobile-first already; carousel swipe-friendly; form fields full-width stacked at all sizes.

---

━━━ SCREEN: Listing Leads [V2] ━━━
**URL / Route:** `/properties/:id/leads` (or global `/leads`)
**Access:** Landlord
**Purpose:** Review inbound interest from public listings.

**LAYOUT STRUCTURE:** Header + table/list of lead cards grouped by unit.

**CONTENT AND COMPONENTS:** Lead rows: name, contact info, message preview, submitted date, associated unit, "Convert to Application" action link. Empty state: "No leads yet."

**FEATURES ON THIS SCREEN:** Listing Leads view [V2].

**USER FLOWS:** Flow: "Contact a lead" — click email/phone icon → opens mailto/tel link.

**NAVIGATION FROM THIS SCREEN:** → `/applications` (via convert action)

**RESPONSIVE BEHAVIOUR:** Table → stacked cards on mobile.

---

━━━ SCREEN: Rental Application Form (Public) [V2] ━━━
**URL / Route:** `/apply/:token`
**Access:** Public (tokenized link)
**Purpose:** Let a prospective tenant submit an application.

**LAYOUT STRUCTURE:** Single column multi-section form.

**CONTENT AND COMPONENTS:** Unit summary header, sections: Personal Info (name, email, phone), Employment (employer, income), Prior Address, References (repeatable field group: name, phone, relationship), "Submit Application" button, disclosure text clarifying this is self-reported information, not a formal background check.

**FEATURES ON THIS SCREEN:** Tenant Application Form [V2].

**USER FLOWS:**
Flow: "Submit application"
1. Applicant fills all sections
2. Clicks "Submit Application"
3. System calls `POST /public/apply/:token`, screen shows confirmation: "Application submitted — the landlord will review and contact you," landlord notified

**NAVIGATION FROM THIS SCREEN:** None (terminal).

**RESPONSIVE BEHAVIOUR:** Single column at all sizes; repeatable reference fields stack with "+ Add Another Reference" button, full-width on mobile.

---

━━━ SCREEN: Applications Dashboard [V2] ━━━
**URL / Route:** `/applications`
**Access:** Landlord
**Purpose:** Review and manage all rental applications.

**LAYOUT STRUCTURE:** Header + filter bar (status) + table.

**CONTENT AND COMPONENTS:** Table: Applicant Name, Unit, Submitted Date, Status badge (Pending/Approved/Rejected), row click → detail. Empty state: "No applications yet."

**FEATURES ON THIS SCREEN:** Application Review Dashboard [V2].

**USER FLOWS:** Flow: "Review application" — click row → `/applications/:id`

**NAVIGATION FROM THIS SCREEN:** → `/applications/:id`

**RESPONSIVE BEHAVIOUR:** Table → stacked cards on mobile.

---

━━━ SCREEN: Application Detail [V2] ━━━
**URL / Route:** `/applications/:id`
**Access:** Landlord
**Purpose:** Review one application in full and decide.

**LAYOUT STRUCTURE:** Single column detail view + action bar.

**CONTENT AND COMPONENTS:** All submitted fields displayed read-only (personal info, employment, income, references), Reference Contact Log section (notes textarea per reference, "Save Notes" button), Status action buttons: "Approve," "Reject" (each with confirmation), "Convert to Lease" button (enabled only if Approved).

**FEATURES ON THIS SCREEN:** Application Review Dashboard [V2], Reference Contact Log [V2], Convert Approved Application to Lease [V2].

**USER FLOWS:**
Flow: "Approve and convert to lease"
1. Click "Approve" → status updates
2. Click "Convert to Lease" → navigates to `/leases/new` with tenant/unit fields pre-filled from application data

**NAVIGATION FROM THIS SCREEN:** → `/leases/new` (pre-filled), → `/applications` (back)

**RESPONSIVE BEHAVIOUR:** Single column at all sizes; action buttons stack full-width on mobile.

---

━━━ SCREEN: Vendor Directory [V2] ━━━
**URL / Route:** `/vendors`
**Access:** Landlord
**Purpose:** Maintain a private list of trusted contractors.

**LAYOUT STRUCTURE:** Header ("+ Add Vendor") + list/table.

**CONTENT AND COMPONENTS:** Table: Name, Trade, Phone, Notes preview, "..." menu (Edit, Delete). Empty state: "No vendors saved yet."

**FEATURES ON THIS SCREEN:** Vendor Contact List [V2].

**USER FLOWS:**
Flow: "Add vendor" — click "+ Add Vendor" → modal (Name, Trade, Phone, Notes) → Save → `POST /vendors` → row appears

**NAVIGATION FROM THIS SCREEN:** Stays on page (modal-driven).

**RESPONSIVE BEHAVIOUR:** Table → stacked cards on mobile; modal → full-screen sheet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# NAVIGATION MAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```
                                   [ / Landing Page ]
                                    /              \
                            [/signup]            [/login]
                                |                    |
                        [/verify-email]      [role-based redirect]
                                |                /            \
                        [/dashboard] ◄──────────┘        [/portal] (Tenant)
                       (Landlord/PM)                             │
                                                                   │
  ┌──────────────────────────────────────────┐      ┌────────────┴────────────┐
  │           LANDLORD/PM APP                │      │      TENANT PORTAL       │
  │                                            │      │                          │
  │ /dashboard                                │      │ /portal (dashboard)      │
  │   ├─ /properties ──► /properties/:id      │      │   ├─ /portal/lease       │
  │   │        ├─► /properties/new            │      │   │     └─ /portal/lease/sign [V2]
  │   │        └─► /units/:id                 │      │   ├─ /portal/payments     │
  │   ├─ /leases ──► /leases/:id               │      │   │     └─ /portal/payments/pay
  │   │        └─► /leases/new                │      │   ├─ /portal/maintenance │
  │   ├─ /payments                            │      │   │     ├─ /portal/maintenance/new
  │   ├─ /maintenance ──► /maintenance/:id     │      │   │     └─ /portal/maintenance/:id
  │   ├─ /tenants ──► /tenants/:id             │      │   ├─ /portal/messages [V2]
  │   ├─ /team                                │      │   └─ /portal/settings   │
  │   ├─ /applications ──► /applications/:id [V2]     └──────────────────────────┘
  │   ├─ /vendors [V2]                        │
  │   ├─ /messages ──► /messages/:leaseId [V2]│
  │   ├─ /reports                             │
  │   └─ /settings/account, /settings/notifications
  └──────────────────────────────────────────┘

  PUBLIC (unauthenticated, no shell):
  /listings/:id ──(lead form)──► confirmation
  /apply/:token ──(application form)──► confirmation
  /accept-invite?token=xxx ──► /dashboard or /portal

  UTILITY (any state):
  404 (catch-all) · 500 (error boundary)
```

**Main user journeys:**
1. **Landlord onboarding:** `/` → `/signup` → `/verify-email` → `/onboarding` → `/dashboard`
2. **Tenant onboarding:** email invite → `/accept-invite` → `/portal`
3. **Rent collection:** `/portal` → `/portal/payments/pay` → Stripe checkout → confirmation → `/portal/payments`
4. **Maintenance loop:** Tenant `/portal/maintenance/new` → Landlord notified → `/maintenance/:id` (landlord updates status/comments) → Tenant sees update at `/portal/maintenance/:id`
5. **Leasing loop [V2]:** `/units/:unitId/listing` (publish) → `/listings/:id` (public, lead submitted) → `/leads` → `/apply/:token` → `/applications/:id` → "Convert to Lease" → `/leases/new`

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SCREEN COUNT SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Total number of screens: 47**

| Screen Name | Route | Access Level | Priority |
|---|---|---|---|
| Landing Page | `/` | Public | MVP |
| 404 Not Found | `*` | Public | MVP |
| 500 Server Error | (any route) | Public | MVP |
| Sign Up | `/signup` | Public | MVP |
| Log In | `/login` | Public | MVP |
| Forgot Password | `/forgot-password` | Public | MVP |
| Reset Password | `/reset-password` | Public | MVP |
| Verify Email | `/verify-email` | Authenticated (unverified) | MVP |
| Accept Invite | `/accept-invite` | Public (token) | MVP |
| Onboarding Wizard | `/onboarding` | Landlord | MVP |
| Landlord Dashboard | `/dashboard` | Landlord, PM | MVP |
| Properties List | `/properties` | Landlord, PM | MVP |
| Add/Edit Property | `/properties/new`, `/properties/:id/edit` | Landlord, PM | MVP |
| Property Detail | `/properties/:id` | Landlord, PM | MVP |
| Unit Detail | `/units/:id` | Landlord, PM | MVP |
| Leases List | `/leases` | Landlord, PM | MVP |
| Create Lease | `/leases/new` | Landlord, PM | MVP |
| Lease Detail | `/leases/:id` | Landlord, PM | MVP |
| Record Manual Payment (modal) | (modal on Lease Detail) | Landlord, PM | MVP |
| Payments Overview | `/payments` | Landlord, PM | MVP |
| Maintenance Queue | `/maintenance` | Landlord, PM | MVP |
| Maintenance Detail (Landlord) | `/maintenance/:id` | Landlord, PM | MVP |
| Tenant Directory | `/tenants` | Landlord, PM | MVP |
| Tenant Detail | `/tenants/:id` | Landlord, PM | MVP |
| Team (Property Managers) | `/team` | Landlord | MVP |
| Reports / Financials | `/reports` | Landlord | MVP |
| Account Settings | `/settings/account` | All | MVP |
| Notification Settings | `/settings/notifications` | All | MVP |
| Notifications Panel | (dropdown) / `/notifications` | All | MVP |
| Tenant Dashboard | `/portal` | Tenant | MVP |
| Tenant Lease View | `/portal/lease` | Tenant | MVP |
| Lease Signature | `/portal/lease/sign`, `/leases/:id/sign` | Tenant, Landlord | V2 |
| Tenant Payments | `/portal/payments` | Tenant | MVP |
| Make a Payment | `/portal/payments/pay` | Tenant | MVP |
| Tenant Maintenance List | `/portal/maintenance` | Tenant | MVP |
| Submit Maintenance Request | `/portal/maintenance/new` | Tenant | MVP |
| Maintenance Detail (Tenant) | `/portal/maintenance/:id` | Tenant | MVP |
| Tenant Account Settings | `/portal/settings` | Tenant | MVP |
| Messages / Inbox | `/messages`, `/portal/messages` | Landlord, PM, Tenant | V2 |
| Message Thread | `/messages/:leaseId` | Landlord, PM, Tenant | V2 |
| Create/Edit Listing | `/units/:unitId/listing` | Landlord | V2 |
| Public Listing Page | `/listings/:id` | Public | V2 |
| Listing Leads | `/properties/:id/leads` | Landlord | V2 |
| Rental Application Form | `/apply/:token` | Public | V2 |
| Applications Dashboard | `/applications` | Landlord | V2 |
| Application Detail | `/applications/:id` | Landlord | V2 |
| Vendor Directory | `/vendors` | Landlord | V2 |

