
A note before diving in: every prompt below assumes the same design system throughout, so I'll state it once here rather than repeat it in every single prompt — but each prompt still fully specifies its own screen content.

**Global Design System (apply to every screen):**
Colors: Primary `#1E3A5F` (deep navy), Primary Light `#3B6EA5`, Accent/Success `#2F9E44`, Warning `#E8A33D`, Danger `#D64545`, Background `#F7F8FA`, Surface `#FFFFFF`, Border `#E2E5EA`, Text Primary `#1A1D23`, Text Secondary `#6B7280`. Font: Inter (Google Font) for all text, tabular figures for numbers/currency. Border radius: 12px cards, 8px buttons/inputs, 999px pills/badges. Shadows: subtle `0 1px 3px rgba(0,0,0,0.08)` on cards. Icons: Lucide, 1.5px stroke, outline style. 4px spacing grid.

---

STITCH PROMPT: Landing Page — /
━━━ ━━━

Design a professional SaaS marketing landing page for "Keystead," a property management web application, at 1440px desktop width. The visual mood is trustworthy, calm, and professional — like a modern fintech product, not a flashy startup page. Use a clean white (#FFFFFF) background for most sections with one alternating light gray section (#F7F8FA). Primary brand color is deep navy blue #1E3A5F, accent color is calm green #2F9E44, all text uses the Inter font family, headings in weight 700, body text in weight 400 at #1A1D23, secondary/muted text at #6B7280.

Top navigation bar: full-width, white background, subtle bottom border (#E2E5EA), height approximately 72px, horizontally padded 64px on each side. Left side: a simple wordmark logo "Keystead" in navy #1E3A5F, bold, 22px, with a small house/key icon (Lucide "key" icon, 1.5px stroke, navy) to its left. Center-right: navigation text links "Features" and "How It Works" in #6B7280, 15px, medium weight, with hover state implied (slightly darker). Far right: a text link "Log In" in navy #1E3A5F, and a solid navy filled button "Get Started Free" with white text, 8px border radius, padding 12px 24px.

Hero section: centered content, generous vertical padding (120px top and bottom), max-width 800px centered horizontally. A small pill badge above the headline reading "Built for independent landlords" in light navy background (#EBF1F8) with navy text, 999px radius. Below it, a large H1 headline in navy #1E3A5F, 48px, bold: "Property management, without the spreadsheets." Below that, a subheadline in #6B7280, 18px, regular weight, max-width 600px: "Keystead helps landlords manage properties, collect rent, and handle maintenance requests — all in one simple dashboard." Below the subheadline, two buttons side by side with 16px gap: a large solid navy button "Get Started Free" (white text, 8px radius, padding 14px 28px) and a secondary outlined button "Log In" (navy border and text, white background, same padding). Below the buttons, small trust text in #6B7280, 13px: "No credit card required · Free to use."

Below the hero, a large hero image/illustration area: a clean mockup screenshot-style illustration of the Keystead dashboard interface floating in a browser-chrome frame, showing stat cards and a data table, with a soft shadow beneath it, rounded 12px corners, centered, width approximately 1000px, sitting on the light gray background section.

Features section (light gray #F7F8FA background, full width, generous padding 96px vertical): centered H2 heading "Everything you need to manage your properties," 32px, navy, bold, centered. Below it, a 4-column grid of feature cards, each card: white background, 12px radius, subtle shadow, padding 32px, containing a colored icon in a circular badge at top (navy circle background, white Lucide icon inside — building icon for "Properties," dollar-sign icon for "Rent Collection," wrench icon for "Maintenance," user icon for "Tenant Portal"), followed by a card title in 18px bold navy, followed by a 2-line description in 14px #6B7280. Card 1: "Properties & Units" — "Organize every property and unit in one clean dashboard." Card 2: "Rent Collection" — "Accept online payments or record cash and check by hand." Card 3: "Maintenance Tracking" — "Tenants submit requests with photos, you track every fix." Card 4: "Tenant Portal" — "Give tenants self-service access to pay rent and get help."

How It Works section (white background, padding 96px vertical): centered H2 "Get started in minutes," 32px navy bold, centered. Below, a horizontal 3-step layout with connecting thin dashed lines between steps, each step: a large circular numbered badge (navy background, white number, 48px diameter), a step title in 18px bold navy below it, and a short description in 14px #6B7280. Step 1: "Add your property" — "Enter your property and unit details in a few clicks." Step 2: "Invite your tenants" — "Send an email invite so tenants can access their portal." Step 3: "Get paid & manage maintenance" — "Collect rent online and handle requests from one place."

Footer: navy background #1E3A5F, full width, padding 64px vertical, white text. Left side: Keystead logo in white. Center/right: footer link columns in light gray text (#B8C4D4) — "Product" (Features, How It Works), "Company" (About, Contact), "Legal" (Terms, Privacy). Bottom row, thin top border in a lighter navy shade, small copyright text centered: "© 2026 Keystead. All rights reserved." in 13px light gray.

Spacing feel: spacious and airy throughout, generous whitespace between sections (96-120px), consistent with a premium SaaS product. Typography hierarchy is strongly differentiated — large bold headlines, smaller muted body text. Overall impression: the user should feel this is a polished, trustworthy, professional tool worth signing up for immediately — calm and competent, not gimmicky.

END ━━━ ━━━

---

STITCH PROMPT: Sign Up — /signup
━━━ ━━━

Design the account creation screen for Keystead at 1440px desktop width. Purpose: let a new landlord create an account. Overall layout: full viewport height, centered content — a two-column split-screen layout. Left column (roughly 45% width) has a solid navy background #1E3A5F with a large centered illustration (simple line-art style, white/light navy tones, depicting a house with a key icon) and a headline overlay in white text, 28px bold: "Manage your properties with confidence" with a supporting line in light navy-tinted white text below: "Join landlords who've simplified rent collection and maintenance tracking." Right column (55% width) has a white background #FFFFFF and contains the signup form, vertically centered, horizontally padded, max content width 400px.

Top of the form area: small Keystead logo (navy, with key icon) aligned left, clickable back to landing page. Below it, heading "Create your account," 28px bold, navy #1E3A5F. Below, muted subtext 14px #6B7280: "Start managing your properties in minutes."

Form fields, stacked vertically with 16px gaps: 
Field 1 — Label "Full Name" (13px medium, #1A1D23) above a text input (white background, 1px border #E2E5EA, 8px radius, 44px height, padding 12px, placeholder text "Jane Whitfield" in #9CA3AF).
Field 2 — Label "Email" above email input, placeholder "jane@example.com".
Field 3 — Label "Password" above password input with a small eye icon (Lucide "eye"/"eye-off" toggle) on the right side inside the input, placeholder "Create a password". Directly below this field, a thin horizontal password-strength bar (4 segments, currently showing 2 segments filled in amber #E8A33D representing "Medium" strength) with small text "Medium strength" in 12px #6B7280 beside it.
Field 4 — Label "Confirm Password" above a matching password input, placeholder "Re-enter your password".

Below the fields, a checkbox row: a square checkbox (unchecked, 1px border #E2E5EA) followed by text 13px #6B7280: "I agree to the Terms of Service and Privacy Policy" with "Terms of Service" and "Privacy Policy" as navy underlined links within the text.

Below that, a full-width primary button "Create Account," solid navy #1E3A5F background, white bold text, 8px radius, 48px height.

Below the button, a horizontal divider with centered text "or" in #9CA3AF on a thin line #E2E5EA.

Below the divider, a full-width secondary button "Continue with Google," white background, 1px border #E2E5EA, 8px radius, containing a small Google "G" icon on the left and dark gray text.

At the very bottom, centered text 14px: "Already have an account? " in #6B7280 followed by "Log in" in navy bold, underlined, as a link.

Show one inline validation example: under the Email field, a small red text "An account with this email already exists" in #D64545, 12px, with the Email input's border highlighted in red #D64545 to demonstrate the error state pattern.

Color usage: navy dominates the left panel and all primary actions/links; white dominates the form background; red only appears in the validation error example; amber only in the password strength indicator.

Typography: form heading 28px bold, field labels 13px medium, input text 15px regular, helper/error text 12-13px, button text 15px semibold.

Spacing feel: comfortable, not cramped — 16px between form fields, 32px between major form groups (fields block, checkbox, button, divider, oauth, footer link).

Overall impression: this should feel like a premium, secure, professional signup experience — the split-screen with brand illustration on one side reinforces trust while the clean form on the other side feels effortless to complete.

END ━━━ ━━━

---

STITCH PROMPT: Log In — /login
━━━ ━━━

Design the login screen for Keystead at 1440px desktop width. Purpose: authenticate an existing user of any role. Use the identical split-screen layout pattern as the Sign Up screen for visual consistency: left 45% column solid navy #1E3A5F background with the same house/key line-art illustration, but this time the headline reads "Welcome back" in white 28px bold, with supporting text "Log in to manage your properties or pay your rent" in light navy-white below. Right 55% column white background, form vertically centered, max-width 400px.

Top: Keystead logo top-left (navy, key icon), clickable. Below: heading "Log in to Keystead," 28px bold navy. Subtext below: "Enter your details to access your account," 14px #6B7280.

Form fields stacked with 16px gaps:
Field 1 — Label "Email" above text input, placeholder "you@example.com."
Field 2 — Label "Password" above password input with eye-toggle icon inside, placeholder "Enter your password." On the same row as the "Password" label, right-aligned, a small text link "Forgot password?" in navy #1E3A5F, 13px, underlined.

Below fields: a checkbox row — square checkbox (unchecked) + text "Remember me for 30 days" in 13px #6B7280.

Below that: a full-width primary button "Log In," solid navy background, white bold text, 48px height, 8px radius.

Show an example error state above the form fields: a full-width inline alert banner with light red background #FDECEC, red left border accent 3px #D64545, containing a small alert-circle Lucide icon in red and text "Incorrect email or password. Please try again." in #D64545, 14px, with 8px radius and 12px padding — positioned directly above the Email field to demonstrate the error state.

Below the login button: divider with "or" text, then "Continue with Google" secondary button identical style to Sign Up screen.

Bottom: centered text "Don't have an account? " in #6B7280 followed by "Sign up" navy bold underlined link.

Typography and spacing: identical system to Sign Up screen for consistency — 28px heading, 13px labels, 15px input text, 48px button height, 16px field gaps.

Overall impression: familiar, fast, low-friction — a returning user should feel this screen respects their time, with the error state example showing the app handles mistakes gracefully rather than harshly.

END ━━━ ━━━

---

STITCH PROMPT: Forgot Password — /forgot-password
━━━ ━━━

Design the password reset request screen for Keystead at 1440px desktop width. Purpose: let a user request a password reset email. Use the same split-screen layout as Login/Signup for consistency — left navy panel with illustration, but headline text changes to "Forgot your password?" in white 28px bold with supporting text "No worries, we'll help you reset it" below. Right white panel, centered form, max-width 400px.

Top: Keystead logo, back arrow icon (Lucide "arrow-left") in #6B7280 positioned above the logo or beside it, functioning as a "back to login" affordance. Heading: "Reset your password," 28px bold navy. Subtext: "Enter the email associated with your account and we'll send you a link to reset your password," 14px #6B7280, max-width 340px.

Single form field: Label "Email" above a text input, placeholder "you@example.com."

Below: full-width primary button "Send Reset Link," solid navy, white text, 48px height, 8px radius.

Below button: centered text link "Back to log in," navy, 14px, with a small left-arrow icon beside it.

Also show, as a secondary state example within the same design (label it as "confirmation state" or depict as the same screen post-submission): replace the form area conceptually with a confirmation panel — a green circular checkmark icon badge (Lucide "check-circle," #2F9E44, inside a light green circle background #E8F5EA, 56px diameter) centered, below it text "Check your email" 20px bold navy, below that "If an account exists for you@example.com, we've sent a password reset link. It may take a few minutes to arrive." in 14px #6B7280 centered, max-width 320px, and below that a text link "Back to log in."

Typography and spacing: consistent 28px/14px/13px hierarchy matching Login screen; generous 32px spacing between heading block, form block, and footer link.

Overall impression: reassuring and simple — a one-field form that clearly communicates what will happen next, reducing anxiety for a user who's locked out of their account.

END ━━━ ━━━

---

STITCH PROMPT: Reset Password — /reset-password
━━━ ━━━

Design the new-password-entry screen for Keystead at 1440px desktop width. Purpose: let a user set a new password after clicking their emailed reset link. Same split-screen pattern: left navy panel with illustration and headline "Almost there" in white 28px bold, supporting text "Choose a new password for your account." Right white panel, centered form, max-width 400px.

Top: Keystead logo. Heading "Set a new password," 28px bold navy. Subtext "Your new password must be at least 8 characters," 14px #6B7280.

Form fields stacked 16px gap:
Field 1 — Label "New Password" above password input with eye-toggle icon, placeholder "Enter new password." Below it, the same 4-segment password strength bar component as Sign Up, showing 4/4 segments filled green #2F9E44 with text "Strong password" 12px #2F9E44.
Field 2 — Label "Confirm New Password" above password input, placeholder "Re-enter new password."

Below fields: full-width primary button "Reset Password," solid navy, white bold text, 48px height.

Below button, show an error-state variant example as a note within the design: a light red alert banner above the form reading "This link has expired. Request a new one." in #D64545 with a text link "Request new link" navy underlined within or below the banner.

Typography/spacing: identical system to prior auth screens for full visual consistency.

Overall impression: quick, confident completion of the reset flow — the strong-password indicator reinforces good security practice without being punitive.

END ━━━ ━━━

---

STITCH PROMPT: Verify Email — /verify-email
━━━ ━━━

Design the email verification prompt screen for Keystead at 1440px desktop width. Purpose: tell a newly registered user to check their inbox before proceeding. Layout: full viewport height, white background #FFFFFF, single centered card (no split-screen this time — full centered layout since there's no form to balance visually), card max-width 440px, white background, 12px radius, subtle shadow, padding 48px, centered both horizontally and vertically on the page.

Inside the card: centered illustration at top — a simple line-art envelope icon inside a circular light navy badge (#EBF1F8 background, navy #1E3A5F envelope icon, 72px diameter circle). Below, centered heading "Verify your email," 24px bold navy. Below, centered body text 14px #6B7280, max-width 320px: "We've sent a verification link to jane@example.com. Click the link in that email to activate your account."

Below the text, a full-width outlined button "Resend Email," white background, 1px navy border, navy text, 8px radius, 44px height. Show this button in a disabled/countdown state for realism: grayed out background #F3F4F6, gray text #9CA3AF, containing text "Resend Email (0:47)" to depict the 60-second rate-limit cooldown.

Below the button, small centered text link "Log Out," #6B7280, 13px, underlined on hover implied.

Typography: heading 24px bold, body 14px regular, button text 15px medium.

Spacing feel: generous, calm, uncluttered — this is a "waiting" screen so it should feel patient rather than urgent, with lots of whitespace around the single card.

Overall impression: reassuring pause screen — the user should immediately understand they need to check their email and know exactly how to get another one if needed.

END ━━━ ━━━

---

STITCH PROMPT: Accept Invite — /accept-invite
━━━ ━━━

Design the invite-acceptance screen for Keystead at 1440px desktop width, used by tenants or property managers activating an account from an email invite. Purpose: let an invited user set a password and join. Use the same split-screen layout pattern as Login/Signup: left navy panel with house/key illustration, headline "You're invited" in white 28px bold, supporting text "Someone has invited you to Keystead" below. Right white panel, centered form, max-width 400px.

Top: Keystead logo. Below it, a highlighted context card: light navy background #EBF1F8, 8px radius, padding 16px, containing a small building icon (navy) and text: "You've been invited to Unit 4B at Maple Ridge Apartments by Sarah Chen" in 14px, navy bold for the property name, regular #1A1D23 for the rest.

Below the context card, heading "Activate your account," 22px bold navy. Below, a read-only display field: Label "Email" above a grayed-out, non-editable input showing "marcus.reed@gmail.com" with a small lock icon on the right side to indicate it's fixed.

Form fields below, 16px gap:
Field — Label "Create Password" above password input with eye-toggle icon, placeholder "Choose a password."
Field — Label "Confirm Password" above password input, placeholder "Re-enter your password."

Below: full-width primary button "Activate Account," solid navy, white bold text, 48px height, 8px radius.

Below button: small centered text 12px #9CA3AF: "By activating your account, you agree to Keystead's Terms of Service."

Typography/spacing: consistent with the auth screen system — 22-28px headings, 13px labels, 16px field gaps.

Overall impression: personalized and welcoming — the context card makes clear exactly what the person is joining and who invited them, reducing confusion for a user who didn't initiate the signup themselves.

END ━━━ ━━━

---

STITCH PROMPT: Onboarding Wizard — /onboarding
━━━ ━━━

Design the first-time landlord setup wizard for Keystead at 1440px desktop width. Purpose: guide a brand-new landlord through creating their first property, unit, and tenant invite in three steps. Layout: full viewport height, light gray background #F7F8FA, single centered card, max-width 640px, white background, 12px radius, shadow, padding 48px, vertically centered on page.

Top of card: a horizontal step-progress indicator — three circular step markers connected by thin lines. Step 1 marker: filled navy circle with white checkmark or "1," label below "Add Property" in navy bold 13px. Step 2 marker: navy outlined circle (currently active, larger/bolder ring) with "2" in navy, label "Add Unit" in navy bold 13px (this is the active step, shown slightly emphasized). Step 3 marker: gray outlined circle #E2E5EA with gray "3," label "Invite Tenant" in #9CA3AF 13px. Connect markers with thin horizontal lines, navy-colored between completed/active steps, gray between remaining steps.

Below the step indicator, small skip link top-right of the card: "Skip for now" in #6B7280 underlined, 13px.

Main content area (showing Step 2 "Add Unit" as the active state for this design, since it demonstrates mid-flow): heading "Add your first unit," 22px bold navy. Subtext "Add a unit to Maple Ridge Apartments — you can add more later," 14px #6B7280.

Form fields in a 2-column grid layout (2 fields per row), 16px gaps:
Row 1: "Unit Number" text input (placeholder "101") | "Base Rent" input with $ prefix icon (placeholder "1,500")
Row 2: "Bedrooms" number input (placeholder "2") | "Bathrooms" number input (placeholder "1")
Row 3 (full width): "Square Feet" number input (placeholder "850")

Bottom of card: navigation row — left side a text button "Back" with left-arrow icon, #6B7280; right side a solid navy button "Next" with right-arrow icon, white text, 8px radius, 44px height, padding 12px 24px.

Small dot pagination or step counter text below the buttons, centered, 12px #9CA3AF: "Step 2 of 3."

Typography: heading 22px bold, subtext 14px, field labels 13px medium, input text 15px.

Spacing feel: comfortable and reassuring, generous 24px padding between form rows, this should feel like a short, achievable checklist rather than a long form.

Overall impression: momentum and clarity — the user should feel guided and confident, understanding exactly how many steps remain and what each accomplishes.

END ━━━ ━━━

---

STITCH PROMPT: Landlord Dashboard — /dashboard
━━━ ━━━

Design the main landlord dashboard for Keystead at 1440px desktop width. Purpose: give the landlord an at-a-glance view of portfolio health. Overall layout: two-region app shell — a fixed left sidebar (240px wide) and a main content area (remaining width) with a top bar above the main content.

**Left Sidebar:** background navy #1E3A5F, full viewport height, fixed. Top: Keystead logo in white with key icon, padding 24px. Below, a vertical navigation list with 8px vertical gaps, each item: icon (Lucide, 1.5px stroke) + label text, 15px, padding 12px 16px, 8px border radius on hover/active. Items in order: "Dashboard" (grid icon) — currently ACTIVE, shown with a lighter navy background #2A4A73 highlight and white bold text; "Properties" (building icon, light navy-white text #C4D3E5); "Leases" (file-text icon); "Payments" (dollar-sign icon); "Maintenance" (wrench icon, with a small red notification dot badge showing "3"); "Tenants" (users icon); "Team" (user-plus icon); "Reports" (bar-chart icon). Below a divider line, "Settings" (gear icon) near the bottom. At the very bottom of the sidebar, a user profile mini-card: circular avatar (initials "AR" on navy-light background), name "Amara Reyes" in white 14px, role "Landlord" in light gray 12px, with a small chevron icon suggesting a dropdown menu.

**Top Bar:** white background, full width of main content area, height 64px, bottom border #E2E5EA, padding 0 32px, flex row with space-between. Left side: page heading "Dashboard" 20px bold navy (or omitted if redundant with sidebar — include a breadcrumb-style greeting instead). Right side: a search icon button (V2, grayed placeholder), a notification bell icon with a small red dot badge, and the same avatar mini-menu.

**Main Content Area:** background light gray #F7F8FA, padding 32px.

Top of content: greeting heading "Welcome back, Amara" 24px bold navy, with today's date "Wednesday, July 15, 2026" in 14px #6B7280 beside or below it.

Below, a row of 4 stat cards, equal width, 20px gap, each white background, 12px radius, shadow, padding 24px: 
Card 1 "Total Units" — large number "18" in 28px bold navy, below it small text "14 occupied · 4 vacant" in 13px #6B7280, small building icon top-right in navy circle badge.
Card 2 "Occupancy Rate" — large "78%" in 28px bold green #2F9E44, below a thin horizontal progress bar filled 78% in green, small percent icon.
Card 3 "Income This Month" — large "$21,400" in 28px bold navy, below "of $24,600 expected" in 13px #6B7280, small dollar icon.
Card 4 "Open Maintenance Tickets" — large "3" in 28px bold amber #E8A33D (since >0), below "1 urgent" in 13px #D64545, small wrench icon.

Below the stat row, a two-column layout (roughly 60/40 split, 24px gap):

Left column, white card, 12px radius, padding 24px: heading "Open Maintenance Tickets" 16px bold navy with a "View All" link top-right in navy 13px. Below, a simple table with columns "Unit," "Issue," "Priority," "Status" — rows: "Maple Ridge #204 / Leaking kitchen faucet / [Urgent badge red] / [Open badge]", "Sunset Villas #12 / AC not cooling / [High badge amber] / [In Progress badge blue]", "Maple Ridge #101 / Broken mailbox lock / [Low badge gray] / [Open badge]". Priority badges are small pills with colored backgrounds (red/amber/gray) and colored text. Status badges are pills too (blue for In Progress, gray-outline for Open).

Right column, stacked as two white cards: 
Card A "Upcoming Lease Expirations," 16px bold navy heading, below a list of 3 rows each showing tenant name, unit, and expiration date with a small calendar icon: "Marcus Reed — Unit 4B — Expires Aug 15, 2026", "Priya Nair — Unit 12 — Expires Aug 30, 2026", "David Kim — Unit 7 — Expires Sep 10, 2026," each row clickable with a subtle hover state implied.
Card B "Recent Activity," 16px bold navy heading, below a vertical timeline-style list with small colored dot icons and text: green dot "Payment received — $1,450 from Marcus Reed — 2 hours ago", amber dot "New maintenance request — Unit 204 — 5 hours ago", navy dot "Lease signed — Unit 7, David Kim — Yesterday."

Color usage on this screen: navy for sidebar, headings, and primary data; green for positive financial/occupancy indicators; amber for warnings (open tickets, medium priority); red for urgent/danger states; light gray background separates white cards clearly.

Typography: stat numbers 28px bold, card headings 16px bold, table/list text 14px regular, muted meta text 13px, badges 12px medium.

Spacing feel: comfortable dashboard density — enough whitespace to breathe but enough data visible without scrolling excessively; 24px gaps between major regions, 16px internal card padding rhythm.

Overall impression: the landlord should feel instantly oriented — "here's how my business is doing today" — competent, data-rich, but calm and never cluttered.

END ━━━ ━━━

---

STITCH PROMPT: Properties List — /properties
━━━ ━━━

Design the properties list screen for Keystead at 1440px desktop width. Purpose: browse and manage all properties in the landlord's portfolio. Layout: same app shell as Dashboard (navy left sidebar with "Properties" now shown as the ACTIVE nav item highlighted, white top bar, light gray main content area).

Top bar: page heading "Properties" 20px bold navy on the left. On the right side of the top bar or just below it in the main content, a prominent solid navy button "+ Add Property," white text, 8px radius, icon (Lucide "plus") to the left of the text.

Below top bar, in main content padding 32px: a filter/toolbar row — a search input (left-aligned, 320px wide, white background, 1px border #E2E5EA, 8px radius, placeholder "Search properties..." with a small search icon inside on the left) and a sort dropdown (right-aligned, white background, border, showing "Sort: Name" with a small chevron-down icon).

Below the toolbar, a grid of property cards, 3 columns, 24px gap. Each card: white background, 12px radius, shadow, overflow-hidden. Top of card: a cover photo area (16:9 aspect ratio) showing a placeholder building photograph (warm-toned exterior photo style) with a small occupancy badge pill overlaid top-right corner of the photo (e.g., green pill "4/5 Occupied" or amber pill "2/5 Occupied"). Below the photo, padding 20px: property name "Maple Ridge Apartments" 16px bold navy, address "142 Birchwood Lane, Austin, TX" 13px #6B7280 below it with a small map-pin icon, then a divider, then a bottom row with two stat mini-columns: "5 Units" (14px bold navy) with "Units" label below in 11px gray, and "$6,200/mo" (14px bold green) with "Income" label below — separated by a thin vertical divider line.

Show 3 example property cards with realistic data: "Maple Ridge Apartments — 142 Birchwood Lane, Austin, TX — 4/5 Occupied — 5 Units — $6,200/mo," "Sunset Villas — 88 Sunset Blvd, Austin, TX — 3/3 Occupied — 3 Units — $4,500/mo," "Oakwood Duplex — 27 Oak Street, Austin, TX — 1/2 Occupied — 2 Units — $1,800/mo" (this last one shows an amber "1/2 Occupied" badge to demonstrate the vacancy state).

Typography: card title 16px bold navy, address 13px regular gray with icon, stat numbers 14px bold, stat labels 11px uppercase-tracking gray.

Color usage: white cards on light gray background; green badges for high occupancy, amber for partial/low occupancy; navy for all headings and primary actions.

Spacing feel: airy grid with generous 24px gutters, cards feel substantial and clickable (implied hover elevation).

Overall impression: this should feel like browsing a real, well-organized real estate portfolio — visually rich (photos) rather than a dry spreadsheet-like table, making it satisfying to scan.

END ━━━ ━━━

---

STITCH PROMPT: Add/Edit Property — /properties/new
━━━ ━━━

Design the add/edit property form screen for Keystead at 1440px desktop width. Purpose: create a new property or edit an existing one. Layout: same app shell (navy sidebar, "Properties" active/highlighted since this is a sub-flow), white top bar, light gray main content.

Top bar: left side a breadcrumb "Properties / Add New Property" in 14px, "Properties" in navy clickable link style, "Add New Property" in #6B7280. Right side of top bar: two buttons — outlined "Cancel" button (white background, gray border, gray text) and solid navy "Save Property" button, both 8px radius, positioned top-right, sticky.

Main content: a centered white card, max-width 720px, 12px radius, shadow, padding 40px, centered horizontally within the content area with light gray background visible around it.

Inside the card, form organized into labeled sections with 32px vertical gaps between sections:

Section 1 "Basic Info": section label 13px uppercase bold #9CA3AF letter-spaced. Below: "Property Name" label + text input (placeholder "e.g. Maple Ridge Apartments") full width. Below, "Property Type" label + a dropdown select showing "Multi-Unit" with chevron-down icon, options implied: Single-Family, Multi-Unit, Apartment Complex, Condo.

Section 2 "Address": section label. Below, "Address Line 1" full-width input (placeholder "142 Birchwood Lane"). Below, "Address Line 2" full-width input (placeholder "Apt, suite, etc. (optional)"). Below, a 3-column row: "City" input (placeholder "Austin"), "State" dropdown (showing "TX"), "Zip Code" input (placeholder "78701").

Section 3 "Photo" (shown as a nice-to-have upload area): section label. Below, a dashed-border drop zone, 8px radius, light gray background #F7F8FA, centered content inside: an upload cloud icon (Lucide "upload-cloud," navy), text "Drag and drop a photo here, or " with "browse" as a navy underlined link text, and small helper text below "JPG or PNG, up to 5MB" in 12px #9CA3AF. Height of drop zone approximately 160px.

At the bottom of the card, a thin top border separator, then a "Danger Zone" area (only shown in edit mode, described here for completeness): small red-tinted text "Delete this property" as a text button with a trash icon, in #D64545, with small supporting text below "This cannot be undone and is only possible if there are no active leases" in 12px #9CA3AF.

Typography: section labels 13px bold uppercase tracked, field labels 13px medium #1A1D23, input text 15px, helper text 12px gray.

Color usage: navy for save button and links; white card on gray background; red reserved only for the delete action at the bottom.

Spacing feel: structured and organized — clear visual grouping via section labels and generous 32px section gaps, making a long form feel manageable.

Overall impression: efficient data entry — the user should be able to scan section labels and know exactly where they are in the form, with the drag-drop photo area adding a touch of modern polish.

END ━━━ ━━━

---

STITCH PROMPT: Property Detail — /properties/:id
━━━ ━━━

Design the property detail screen for Keystead at 1440px desktop width. Purpose: central hub showing one property's units, tenants, and financials. Layout: same app shell, "Properties" active in sidebar, white top bar with breadcrumb "Properties / Maple Ridge Apartments" (first part navy link, second part #6B7280), light gray main content, padding 32px.

Header region at top of main content: a wide banner/cover photo (full content width, 240px height, 12px radius, rounded corners, building exterior photo) with a subtle dark gradient overlay at the bottom for text legibility. Overlaid at bottom-left of the banner: property name "Maple Ridge Apartments" in white 28px bold, and below it address "142 Birchwood Lane, Austin, TX 78701" in white/light-gray 14px with a map-pin icon. Overlaid top-right of the banner: an "Edit" button (white/translucent background with blur effect, white text, 8px radius) and a "..." overflow icon button (circular, translucent white background) beside it.

Below the banner, a row of 4 stat cards (same style as Dashboard stat cards but slightly smaller), 20px gap: "Units" — "5" bold navy; "Occupancy" — "80%" bold green with mini progress bar; "Monthly Income" — "$6,200 / $6,200" bold navy (fully collected, shown in green since 100%); "Open Tickets" — "1" bold amber.

Below stats, a horizontal tab bar: "Units" (active, navy bold text with a navy underline indicator 2px beneath it) and "Financials" (inactive, #6B7280 text) as pill or underline-style tabs, 24px gap between tab labels, positioned above a thin full-width border line.

Below tabs (showing "Units" tab content, active state): a section header row with "5 Units" text 16px bold navy on left, and a solid navy small button "+ Add Unit" on the right with plus icon.

Below, a table of units, white card container, 12px radius, shadow, containing rows with columns: "Unit," "Beds/Baths," "Status," "Tenant," "Rent," and a "..." actions icon column. Column headers in 12px uppercase bold #9CA3AF on a light gray table-head background. Rows (14px text, 1px border-bottom #E2E5EA between rows, comfortable 16px vertical padding per row):
Row 1: "101" | "2 bed / 1 bath" | [green "Occupied" pill badge] | "Marcus Reed" (with small circular avatar initials) | "$1,450/mo" | "..." icon
Row 2: "102" | "1 bed / 1 bath" | [gray outline "Vacant" pill badge] | "—" (em dash, muted) | "$1,100/mo" | "..." icon
Row 3: "201" | "2 bed / 2 bath" | [green "Occupied" pill] | "Priya Nair" | "$1,650/mo" | "..." icon
Row 4: "202" | "2 bed / 1 bath" | [amber "Maintenance" pill] | "David Kim" | "$1,500/mo" | "..." icon
Row 5: "204" | "3 bed / 2 bath" | [green "Occupied" pill] | "Elena Vasquez" | "$1,900/mo" | "..." icon

Each row should feel clickable (implied hover shading).

Typography: property name 28px bold on banner, stat numbers 22-24px bold, table headers 12px uppercase, table body 14px regular.

Color usage: green for occupied/positive status pills, gray-outline for vacant, amber for maintenance status; navy for headings, buttons, and links throughout.

Spacing feel: dense-but-organized table layout balanced by generous card padding and stat card breathing room above.

Overall impression: this should feel like the command center for one specific property — comprehensive but scannable, giving the landlord everything they need about this property in one page.

END ━━━ ━━━

---

STITCH PROMPT: Unit Detail — /units/:id
━━━ ━━━

Design the unit detail screen for Keystead at 1440px desktop width. Purpose: show full detail on one unit — its current lease/tenant and history. Layout: same app shell, "Properties" active in sidebar, white top bar with breadcrumb "Properties / Maple Ridge Apartments / Unit 101" (first two segments navy links, last segment gray), light gray main content, padding 32px.

Header row: left side "Unit 101" heading 24px bold navy with a green "Occupied" pill badge beside it; right side an "Edit" outlined button (navy border/text, white background, 8px radius).

Below header, a two-column layout (55/45 split, 24px gap):

Left column: 
Card "Current Lease" — white background, 12px radius, shadow, padding 24px. Top row inside: circular avatar with initials "MR" (navy background, white text) beside tenant name "Marcus Reed" 16px bold navy (styled as a clickable link), with small email/phone icons below the name in 13px gray "marcus.reed@gmail.com · (512) 555-0142". Below, a divider, then a 2-column mini-grid: "Rent" — "$1,450/mo" bold, "Lease Dates" — "Jan 1, 2026 – Dec 31, 2026", "Deposit" — "$1,450", "Due Day" — "1st of month". Below, a full-width outlined button "View Full Lease" navy border/text with a right-chevron icon.

Below that card, another card "Unit Specs": white, 12px radius, padding 24px, containing a 4-column icon-stat row: bed icon + "2 Bedrooms", bath icon + "1 Bathroom", square icon + "850 sq ft", dollar icon + "$1,450 base rent".

Right column: a single card "Quick Info" (or omit, using left column full width instead) — alternatively show this column as the tab section described below stacked full width. For a cleaner design, make the right column contain a small vertical stat list: "Status" green pill "Occupied", "Property" "Maple Ridge Apartments" as a link, "Added" "Jan 15, 2025".

Below the two-column section, full-width horizontal tab bar: "Lease History" (active, navy underline) and "Maintenance History" (inactive gray), same tab style as Property Detail screen.

Below tabs (showing Lease History active content): a table, white card, columns "Tenant," "Dates," "Rent," "Status" — rows: "Marcus Reed / Jan 1, 2026 – Dec 31, 2026 / $1,450/mo / [green Active pill]", "Jonathan Blake / Jan 1, 2024 – Dec 31, 2025 / $1,350/mo / [gray Expired pill]".

Typography: unit heading 24px bold, card titles 16px bold, tenant name 16px bold link-styled navy, stat values 14-16px, labels 12-13px gray.

Color usage: green Occupied/Active pills, navy links and headings, gray muted secondary info throughout.

Spacing feel: comfortable two-column dashboard density transitioning to a clean table below — consistent card padding of 24px throughout.

Overall impression: complete situational awareness of one unit at a glance — who lives there, what they pay, and what's happened historically, without needing to click elsewhere.

END ━━━ ━━━

---

STITCH PROMPT: Leases List — /leases
━━━ ━━━

Design the leases list screen for Keystead at 1440px desktop width. Purpose: view and manage all leases across the portfolio. Layout: same app shell, "Leases" active in sidebar, white top bar with heading "Leases" 20px bold navy on left, solid navy "+ Create Lease" button top-right with plus icon.

Main content, light gray background, padding 32px. Filter/toolbar row: a horizontal row of filter controls, white background pill-style segmented control for status — "All" (active, navy filled pill), "Active" (gray outline pill), "Expiring Soon" (gray outline pill), "Expired" (gray outline pill), "Terminated" (gray outline pill) — each pill 8px radius or 999px fully rounded, 13px medium text, 8px 16px padding. To the right of the status filter, a property dropdown filter "All Properties" with chevron, and a search input "Search by tenant name..." with search icon, 240px wide.

Below toolbar, a table in a white card container, 12px radius, shadow. Table header row (light gray background, 12px uppercase bold gray text): "Tenant," "Unit / Property," "Rent," "Term," "Status," "Balance," blank actions column.

Table rows (14px text, alternating subtle hover implied, 1px border-bottom #E2E5EA, 16px vertical padding, avatar + name pattern for tenant column):
Row 1: avatar "MR" + "Marcus Reed" | "101 · Maple Ridge Apartments" | "$1,450/mo" | "Jan 1 – Dec 31, 2026" | [green "Active" pill] | "$0.00" in gray | "..." icon
Row 2: avatar "PN" + "Priya Nair" | "201 · Maple Ridge Apartments" | "$1,650/mo" | "Mar 1, 2025 – Aug 30, 2026" | [amber "Expiring Soon" pill] | "$0.00" | "..." icon
Row 3: avatar "DK" + "David Kim" | "202 · Maple Ridge Apartments" | "$1,500/mo" | "Jun 1, 2025 – May 31, 2026" | [green "Active" pill] | "$1,500.00" in bold red #D64545 (overdue balance) | "..." icon
Row 4: avatar "EV" + "Elena Vasquez" | "204 · Maple Ridge Apartments" | "$1,900/mo" | "Feb 1, 2026 – Jan 31, 2027" | [green "Active" pill] | "$0.00" | "..." icon
Row 5: avatar "JB" + "Jonathan Blake" | "101 · Maple Ridge Apartments" | "$1,350/mo" | "Jan 1, 2024 – Dec 31, 2025" | [gray outline "Expired" pill] | "$0.00" | "..." icon

Typography: table header 12px uppercase gray, body text 14px, tenant names 14px medium navy-ish dark, balance figures using tabular numeral formatting, bold red for nonzero/overdue balances.

Color usage: navy for active filter pill and headings; green for Active status; amber for Expiring Soon; gray-outline for Expired; red text specifically for any nonzero overdue balance to draw the eye.

Spacing feel: dense data-table feel appropriate for a management screen, but with enough row padding (16px) to avoid feeling cramped.

Overall impression: a comprehensive, sortable financial and lease-status overview — the landlord should immediately spot which tenant owes money (red balance) at a glance.

END ━━━ ━━━

---

STITCH PROMPT: Create Lease — /leases/new
━━━ ━━━

Design the create-lease form screen for Keystead at 1440px desktop width. Purpose: create a new lease, assigning or inviting a tenant to a unit. Layout: same app shell, "Leases" active, white top bar with breadcrumb "Leases / Create Lease," right side has outlined "Cancel" button and solid navy "Create Lease" button (sticky, top-right).

Main content: centered white card, max-width 720px, 12px radius, shadow, padding 40px, on light gray background.

Info banner at very top of card: light navy background #EBF1F8, 8px radius, padding 12px 16px, small info icon (navy) + text "An email invite will be sent to the tenant once this lease is created," 13px navy-dark text.

Below, form organized into labeled sections with 32px gaps:

Section 1 "Unit": label. Below, "Select Unit" dropdown, full width, showing selected value "Unit 102 · Maple Ridge Apartments" with chevron-down. Below the dropdown, a small preview card showing the selected unit's summary: light gray background #F7F8FA, 8px radius, padding 12px, text "1 bed / 1 bath · 650 sq ft · Base rent $1,100/mo" in 13px gray.

Section 2 "Tenant": label. Below, a horizontal segmented toggle: "Invite New Tenant" (active, navy filled) / "Select Existing Tenant" (inactive, gray outline). Below the toggle (showing "Invite New Tenant" state), two fields side by side: "Tenant Name" input (placeholder "Full name") and "Tenant Email" input (placeholder "email@example.com").

Section 3 "Lease Terms": label. Below, a 2-column grid: "Start Date" input with calendar icon (showing "Feb 1, 2026") | "End Date" input with calendar icon (showing "Jan 31, 2027"). Next row: "Rent Amount" input with $ prefix (showing "1,100") | "Rent Due Day" dropdown (showing "1st"). Next row, full width: "Security Deposit" input with $ prefix (showing "1,100").

Section 4 "Late Fees": label, with a toggle switch beside it, currently ON (navy filled toggle). Below (shown expanded since toggle is on): a 3-column row: "Fee Type" segmented toggle "Flat Amount" (active) / "Percentage," "Amount" input with $ prefix (showing "50"), "Grace Period" input with "days" suffix label (showing "5").

Typography: section labels 13px bold uppercase gray, field labels 13px medium, input values 15px, info banner text 13px.

Color usage: navy for active toggles/buttons and info banner accent; white card on gray page background.

Spacing feel: structured multi-section form, same rhythm as Add Property screen (32px between sections) for consistency across the app.

Overall impression: a thorough but well-organized form — despite having many fields, the sectioning and the unit preview card should make the landlord feel confident they're creating an accurate lease.

END ━━━ ━━━

---

STITCH PROMPT: Lease Detail — /leases/:id
━━━ ━━━

Design the lease detail screen for Keystead at 1440px desktop width. Purpose: full view of one lease — terms, tenant, payment ledger, and document. Layout: same app shell, "Leases" active, white top bar breadcrumb "Leases / Marcus Reed — Unit 101," right side "..." overflow menu button (containing implied options: Terminate Lease, Renew Lease) and outlined "Edit Terms" button.

Main content, light gray background, padding 32px. Header block: circular avatar "MR" (large, 56px, navy background white initials) beside tenant name "Marcus Reed" 24px bold navy (clickable link to tenant detail) with subtitle below "Unit 101 · Maple Ridge Apartments" 14px gray, and a green "Active" status pill badge beside the name.

Below header, two-column layout (45/55 split, 24px gap):

Left column: 
Card "Lease Terms" — white, 12px radius, shadow, padding 24px, heading 16px bold navy. Below, a clean 2-column key-value list with 12px row gaps: "Start Date" / "Jan 1, 2026", "End Date" / "Dec 31, 2026", "Monthly Rent" / "$1,450.00" (bold), "Due Day" / "1st of each month", "Deposit" / "$1,450.00", "Late Fee" / "$50 flat, 5-day grace period".
Below that, Card "Document" — white, 12px radius, shadow, padding 24px, heading "Lease Document" 16px bold navy. Below, a thumbnail preview of a PDF page (simple gray document icon/thumbnail with a small "PDF" badge), beside it text "Lease_Agreement_Unit101.pdf" 14px and file size "284 KB" 12px gray, and a "Download" button (navy outlined, download icon) to the right.

Right column: 
Card "Payment Ledger" — white, 12px radius, shadow, padding 24px, header row with "Payment Ledger" 16px bold navy on left and a small navy solid button "+ Record Payment" on the right with plus icon. Below header, a balance summary strip: light green background #E8F5EA, 8px radius, padding 12px 16px, text "Current Balance: $0.00 — Paid in full" in green bold 14px (demonstrating the good-standing state).
Below the balance strip, a payment history table: columns "Due Date," "Amount," "Type," "Method," "Status" — rows:
"Jul 1, 2026 / $1,450.00 / Rent / Stripe (Card) / [green Paid pill]"
"Jun 1, 2026 / $1,450.00 / Rent / Cash / [green Paid pill]"
"May 1, 2026 / $1,450.00 / Rent / Stripe (ACH) / [green Paid pill]"
"Apr 1, 2026 / $1,450.00 / Rent / Check / [green Paid pill]"
Each row 14px text, tabular numeral alignment for amounts, 1px border-bottom between rows.

Typography: tenant name 24px bold, card headings 16px bold, key-value labels 13px gray / values 14-15px bold-ish navy, table text 14px.

Color usage: green for paid/good-standing states, navy for headings and primary actions, light green balance banner reinforcing positive status.

Spacing feel: dashboard-card density, 24px card padding throughout, comfortable 12px row rhythm in the key-value lists.

Overall impression: a complete financial and legal record of one tenancy — reassuring "everything is in order" feeling given the all-green paid states shown.

END ━━━ ━━━

---

STITCH PROMPT: Record Manual Payment Modal — (overlay on Lease Detail)
━━━ ━━━

Design a modal dialog overlay for recording a manual rent payment in Keystead, shown at 1440px desktop width with the Lease Detail screen dimmed behind it (semi-transparent dark overlay, rgba black 50% opacity, covering the full viewport). Purpose: let a landlord log a cash/check payment against a lease.

Modal container: centered on screen, white background, 12px radius, shadow (larger, more pronounced than card shadows — `0 10px 25px rgba(0,0,0,0.15)`), width 480px, padding 32px.

Top of modal: header row with "Record Payment" 18px bold navy on left and a small "X" close icon button (circular, gray, 32px) on the right.

Below header, form fields stacked 16px gap:
"Amount" label above a large input with $ prefix icon, pre-filled value "1,450.00" in bold 18px text (larger than typical input text to emphasize this is a money field).
"Payment Method" label above a dropdown showing "Cash" selected, with chevron-down, options implied: Cash, Check, Other.
"Payment Type" label above a dropdown showing "Rent" selected, options implied: Rent, Late Fee, Deposit, Other.
"Date Paid" label above a date input with calendar icon, showing "Jul 15, 2026" (today's date pre-filled).
"Notes (optional)" label above a textarea, 3 rows tall, placeholder "Add any notes about this payment..."

Bottom of modal: a thin top border separator, then a button row right-aligned with 12px gap: outlined "Cancel" button (gray border/text, white background) and solid navy "Save Payment" button (white text), both 8px radius, 44px height.

Typography: modal title 18px bold, field labels 13px medium, amount input value emphasized at 18px bold, other input text 15px.

Color usage: navy for save button and modal title accent; white modal on darkened backdrop; no error states needed in this default view but note structurally where an inline error would appear (below Amount field, in red).

Spacing feel: compact but not cramped — modals should feel efficient, 16px between fields, 24px padding around the edges.

Overall impression: a fast, frictionless way to log a payment without leaving the lease page — the large amount field draws the eye first since that's the most important value being confirmed.

END ━━━ ━━━

---

STITCH PROMPT: Payments Overview — /payments
━━━ ━━━

Design the portfolio-wide payments overview screen for Keystead at 1440px desktop width. Purpose: reconcile all payments/income across the portfolio. Layout: same app shell, "Payments" active in sidebar, white top bar with heading "Payments" 20px bold navy left, right side an outlined "Export CSV" button (navy border/text, download icon).

Main content, light gray background, padding 32px. Filter row: date range picker (white background, border, showing "Jul 1 – Jul 31, 2026" with calendar icon and chevron), property dropdown filter "All Properties," status filter segmented pills "All / Paid / Overdue / Pending" (same pill style as Leases screen).

Below filters, a row of 3 summary stat cards, 20px gap, same card style as Dashboard: "Total Collected" — "$18,900" bold green with small up-trend arrow icon; "Total Overdue" — "$1,500" bold red; "Total Expected" — "$21,400" bold navy.

Below stats, a table in white card container: columns "Due Date," "Tenant," "Property / Unit," "Amount," "Method," "Status" — rows:
"Jul 1, 2026 / Marcus Reed / Maple Ridge · 101 / $1,450.00 / Stripe (Card) / [green Paid pill]"
"Jul 1, 2026 / Priya Nair / Maple Ridge · 201 / $1,650.00 / Cash / [green Paid pill]"
"Jul 1, 2026 / David Kim / Maple Ridge · 202 / $1,500.00 / — / [red Overdue pill]"
"Jul 1, 2026 / Elena Vasquez / Maple Ridge · 204 / $1,900.00 / Stripe (ACH) / [green Paid pill]"
"Jul 5, 2026 / David Kim / Maple Ridge · 202 / $50.00 / — / [amber Late Fee / Pending pill]"

Each row 14px text, tabular numerals for amounts, avatar-less this time (simpler table since this is financial reconciliation, not tenant browsing) — clicking a row navigates to that lease.

Typography: stat numbers 26px bold, table headers 12px uppercase gray, body 14px.

Color usage: green for paid/collected, red for overdue amounts (both in the stat card and the status pill), amber for pending/late-fee-specific rows, navy for headings and expected/neutral figures.

Spacing feel: dense financial-table density appropriate for an accounting-style screen, but stat cards above provide breathing room and immediate top-line understanding before the detail table.

Overall impression: a clear "money in, money owed" reconciliation view — the landlord should be able to spot the one overdue payment (David Kim, red) instantly against a sea of green paid rows.

END ━━━ ━━━

---

STITCH PROMPT: Maintenance Queue — /maintenance
━━━ ━━━

Design the maintenance request queue screen for Keystead at 1440px desktop width. Purpose: manage all maintenance requests across the portfolio. Layout: same app shell, "Maintenance" active in sidebar (showing the red "3" notification badge as seen on Dashboard), white top bar heading "Maintenance" 20px bold navy left.

Main content, light gray background, padding 32px. Filter row: property dropdown "All Properties," priority filter dropdown "All Priorities," status filter segmented pills "All / Open / In Progress / Resolved / Closed" (pill style consistent with other screens), sort dropdown "Newest First."

Below filters, a table in white card container: columns "Title," "Unit / Property," "Tenant," "Priority," "Status," "Submitted." Rows:
"Leaking kitchen faucet / Maple Ridge · 204 / Elena Vasquez / [red Urgent pill] / [gray outline Open pill] / Jul 14, 2026"
"AC not cooling properly / Sunset Villas · 12 / Priya Nair / [amber High pill] / [blue In Progress pill] / Jul 12, 2026"
"Broken mailbox lock / Maple Ridge · 101 / Marcus Reed / [gray Low pill] / [gray outline Open pill] / Jul 10, 2026"
"Squeaky bedroom door / Maple Ridge · 202 / David Kim / [gray Low pill] / [green Resolved pill] / Jul 5, 2026"
"Dishwasher not draining / Oakwood Duplex · A / Jonathan Blake / [amber Medium pill] / [green Resolved pill] / Jun 28, 2026"

Each row 14px text, priority pills use distinct colors (red for Urgent, amber for High/Medium, gray for Low), status pills use distinct colors (gray-outline for Open, blue #3B6EA5-tinted for In Progress, green for Resolved). Rows feel clickable with hover implied. A small photo-count icon (camera icon + "2") appears next to titles that have attached photos, shown on the first row.

Typography: table headers 12px uppercase gray, body text 14px, pills 12px medium.

Color usage: red for urgent priority, amber for high/medium, gray for low; gray-outline/blue/green for status progression, giving a clear visual sense of the request lifecycle across the table.

Spacing feel: standard dense management table, 16px row padding, consistent with Leases and Payments tables for cross-screen familiarity.

Overall impression: a triage-friendly view — the landlord's eye should immediately go to the red Urgent row at the top, understanding at a glance what needs attention first.

END ━━━ ━━━

---

STITCH PROMPT: Maintenance Detail (Landlord View) — /maintenance/:id
━━━ ━━━

Design the maintenance ticket detail screen (landlord/property-manager view) for Keystead at 1440px desktop width. Purpose: view full ticket detail, update status, and communicate with the tenant. Layout: same app shell, "Maintenance" active, white top bar breadcrumb "Maintenance / Leaking kitchen faucet."

Main content, light gray background, padding 32px. Header block: ticket title "Leaking kitchen faucet" 22px bold navy, below it subtitle "Unit 204 · Maple Ridge Apartments" 14px gray with a small building icon, beside the title a red "Urgent" priority pill and a gray-outline "Open" status pill.

Below header, two-column layout (65/35 split, 24px gap):

Left column (main content):
Card "Description" — white, 12px radius, shadow, padding 24px: body text 14px #1A1D23: "The kitchen sink faucet has been dripping constantly for the past two days. Water is starting to pool under the cabinet — I'm worried about mold. Please send someone as soon as possible." Below the text, small metadata line 12px gray: "Submitted by Elena Vasquez · Jul 14, 2026, 9:32 AM."

Below that, Card "Photos" — white, 12px radius, shadow, padding 24px, heading "Photos (2)" 16px bold navy. Below, 2 thumbnail images side by side (150x150px each, 8px radius, showing generic "kitchen faucet close-up" style photo placeholders), each with a subtle border, clickable to enlarge implied.

Below that, Card "Comments" — white, 12px radius, shadow, padding 24px, heading "Comments" 16px bold navy. Below, a threaded comment list: 
Comment 1: circular avatar "EV" + "Elena Vasquez" bold 13px + timestamp "Jul 14, 9:35 AM" gray 12px, below the text "It's gotten worse overnight, there's now a small puddle."
Comment 2: circular avatar "AR" (different color, e.g. navy since it's the landlord) + "Amara Reyes (Landlord)" bold 13px + timestamp "Jul 14, 11:02 AM", below the text "Thanks for the update — I've scheduled a plumber for tomorrow morning."
Below the thread, a comment input area: rounded text input placeholder "Write a comment..." full width, with a small solid navy "Post" button aligned right beside/below it.

Right column (sidebar):
Card "Status" — white, 12px radius, shadow, padding 20px, heading "Status" 14px bold navy uppercase small. Below, a dropdown select showing current value "Open" with a gray-outline pill styling inside the dropdown trigger itself, chevron-down icon.
Below (separate card or same card, divided by border), "Assigned To" label + dropdown "Unassigned" with chevron.
Below, "Estimated Resolution" label + date input placeholder "Select date."
Below, a divider, then metadata rows in 13px: "Submitted by" / "Elena Vasquez" (link), "Unit" / "204" (link), "Submitted" / "Jul 14, 2026."

Typography: ticket title 22px bold, card headings 16px bold, comment author names 13px bold, comment text 14px, sidebar labels 14px bold uppercase small-caps style, metadata 13px gray.

Color usage: red urgent pill, gray-outline open status pill (shown as editable dropdown in sidebar), navy for landlord's own comment avatar to visually distinguish from tenant avatars, navy for the Post button.

Spacing feel: comfortable card-based layout, 24px padding per card, comment thread has 16px vertical rhythm between entries.

Overall impression: a focused, conversational workspace for resolving one issue — status and assignment controls are immediately visible in the sidebar without scrolling, while the conversation flows naturally in the main column.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Directory — /tenants
━━━ ━━━

Design the tenant directory screen for Keystead at 1440px desktop width. Purpose: browse all current and past tenants across the portfolio. Layout: same app shell, "Tenants" active in sidebar, white top bar heading "Tenants" 20px bold navy left.

Main content, light gray background, padding 32px. Toolbar row: search input "Search tenants by name or email..." 320px wide with search icon, white background border, positioned left.

Below, a table in white card container: columns "Tenant," "Unit / Property," "Lease Status," "Balance," "Contact." Rows:
Avatar "MR" + "Marcus Reed" bold 14px, email "marcus.reed@gmail.com" 12px gray below name | "101 · Maple Ridge Apartments" | [green "Active" pill] | "$0.00" | phone icon + "(512) 555-0142" and mail icon, both small gray icons
Avatar "PN" + "Priya Nair" + email below | "201 · Maple Ridge Apartments" | [green "Active" pill] | "$0.00" | phone/mail icons
Avatar "DK" + "David Kim" + email below | "202 · Maple Ridge Apartments" | [green "Active" pill] | "$1,500.00" in bold red | phone/mail icons
Avatar "EV" + "Elena Vasquez" + email below | "204 · Maple Ridge Apartments" | [green "Active" pill] | "$0.00" | phone/mail icons
Avatar "JB" + "Jonathan Blake" + email below | "— (no active unit)" gray italic | [gray outline "Past Tenant" pill] | "$0.00" | phone/mail icons

Each row 16px vertical padding, two-line tenant cell (name bold + email muted below), 1px border-bottom between rows.

Typography: tenant name 14px bold navy-dark, email 12px gray, table headers 12px uppercase gray.

Color usage: green Active pills, gray-outline Past Tenant pill, red bold text specifically for the nonzero balance row, navy for any interactive elements.

Spacing feel: clean directory-style list, comfortable two-line row height for scanability.

Overall impression: an address-book-like reference the landlord can quickly scan or search to find any tenant's contact info and standing.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Detail — /tenants/:id
━━━ ━━━

Design the individual tenant detail screen for Keystead at 1440px desktop width. Purpose: view one tenant's full profile, lease, and history. Layout: same app shell, "Tenants" active, white top bar breadcrumb "Tenants / Marcus Reed."

Main content, light gray background, padding 32px. Header block: large circular avatar "MR" (64px, navy background white bold initials) beside tenant name "Marcus Reed" 24px bold navy, below name a row of contact info in 14px gray with icons: mail icon + "marcus.reed@gmail.com", phone icon + "(512) 555-0142".

Below header, two-column layout (35/65 split, 24px gap):

Left column:
Card "Current Lease" — white, 12px radius, shadow, padding 24px: "Unit 101 · Maple Ridge Apartments" 15px bold navy (link), below a 2-column key-value list: "Rent" / "$1,450/mo", "Term" / "Jan 1 – Dec 31, 2026", "Status" / [green Active pill]. Below, full-width outlined button "View Full Lease" with right chevron.
Below that, Card "Emergency Contact" — white, 12px radius, shadow, padding 24px: "Name" / "Diane Reed", "Phone" / "(512) 555-0199", "Relationship" / "Mother."

Right column:
Horizontal tab bar: "Payment History" (active, navy underline) / "Maintenance History" (inactive gray).
Below tabs (Payment History active state), a table matching the Lease Detail ledger style: "Date," "Amount," "Status" columns — rows: "Jul 1, 2026 / $1,450.00 / [green Paid]", "Jun 1, 2026 / $1,450.00 / [green Paid]", "May 1, 2026 / $1,450.00 / [green Paid]", "Apr 1, 2026 / $1,450.00 / [green Paid]" — all in a clean white card table.

Typography: tenant name 24px bold, card headings 16px bold, key-value pairs 13-15px, table 14px.

Color usage: navy avatar and headings, green paid/active pills throughout.

Spacing feel: consistent with Lease Detail screen's card rhythm — 24px padding, 12px key-value row gaps.

Overall impression: a complete tenant profile reference — everything the landlord might need to know about this specific person in one glance.

END ━━━ ━━━

---

STITCH PROMPT: Team (Property Managers) — /team
━━━ ━━━

Design the property manager team management screen for Keystead at 1440px desktop width. Purpose: manage delegated property manager access (Landlord only). Layout: same app shell, "Team" active in sidebar, white top bar heading "Team" 20px bold navy left, right side solid navy "+ Invite Manager" button with plus icon.

Main content, light gray background, padding 32px. A table in white card container: columns "Manager," "Assigned Properties," "Status," blank actions column. Rows:
Avatar "SC" + "Sarah Chen" bold 14px, email "sarah.chen@email.com" 12px gray below | "Maple Ridge Apartments, Sunset Villas" as small text with a "2 properties" gray tag | [green "Active" pill] | "..." icon
Avatar "TW" + "Tom Wilkins" + email below | "Oakwood Duplex" | [amber "Pending" pill] | "..." icon

Empty state design note (shown as an alternative full-screen state description): if no property managers exist, main content shows a centered empty state — illustration of two people icons connected by a line (simple line-art, navy/gray tones), heading "You haven't added any property managers" 18px bold navy, subtext "Delegate management of specific properties to trusted team members" 14px gray, and a solid navy "+ Invite Manager" button below.

Typography: manager name 14px bold, email 12px gray, table headers 12px uppercase gray.

Color usage: green Active pill, amber Pending pill, navy for primary button and headings.

Spacing feel: simple, uncluttered list — this is typically a short table, so generous 20px row padding is appropriate.

Overall impression: straightforward delegation control — the landlord should immediately see who has access to what.

END ━━━ ━━━

---

STITCH PROMPT: Reports / Financials — /reports
━━━ ━━━

Design the financial reports screen for Keystead at 1440px desktop width. Purpose: portfolio-wide financial summary (Landlord only). Layout: same app shell, "Reports" active in sidebar, white top bar heading "Reports" 20px bold navy left, right side a date range picker "Jan 1 – Jul 15, 2026" with calendar icon.

Main content, light gray background, padding 32px. Row of 4 stat cards, 20px gap, consistent card style: "Total Income" — "$142,600" bold navy; "Total Expenses" — "$18,200" bold gray (V2 feature, shown for completeness); "Net Income" — "$124,400" bold green; "Delinquency Rate" — "3.2%" bold amber.

Below stats, two-column chart layout (50/50 split, 24px gap):
Left card "Income by Property" — white, 12px radius, shadow, padding 24px, heading 16px bold navy. Below, a horizontal bar chart: 3 bars labeled "Maple Ridge Apartments" (longest bar, navy fill, value label "$74,400" at end), "Sunset Villas" (medium bar, navy fill, "$54,000"), "Oakwood Duplex" (shortest bar, navy fill, "$14,200") — each bar has a light gray track background, rounded bar ends, 8px height bars with generous spacing between them, y-axis labels left-aligned in 13px gray.

Right card "Income Trend" — white, 12px radius, shadow, padding 24px, heading 16px bold navy. Below, a line chart showing monthly income Jan through Jul 2026, x-axis months "Jan Feb Mar Apr May Jun Jul" in 12px gray, y-axis unlabeled but gridlines present, a single smooth navy line with small circular data points at each month, the line trending gently upward, area under the line filled with a very light navy tint (10% opacity gradient fading to transparent).

Below the charts, an "Export" section: white card, padding 24px, heading "Export Data" 16px bold navy, below a description "Download your financial data for accounting or tax purposes" 14px gray, below an outlined navy button "Export Accounting CSV" with download icon.

Typography: stat numbers 26px bold, chart headings 16px bold, axis labels 12-13px gray.

Color usage: navy for bars/lines and primary stats, green for net income (positive), amber for delinquency rate (caution), gray for expenses (neutral/V2 placeholder).

Spacing feel: data-visualization forward, generous card padding (24px) to let charts breathe, consistent with the calm fintech-dashboard aesthetic.

Overall impression: an executive-summary feel — the landlord should be able to understand the financial health of their entire portfolio in under 10 seconds of looking at this screen.

END ━━━ ━━━

---

STITCH PROMPT: Account Settings — /settings/account
━━━ ━━━

Design the account settings screen for Keystead at 1440px desktop width, shown for a Landlord user. Purpose: manage personal profile and security. Layout: same app shell, "Settings" item active in sidebar (or a distinct settings icon at bottom of sidebar), white top bar heading "Settings" 20px bold navy left.

Main content, light gray background, padding 32px, using a settings-specific sub-layout: a left sub-navigation column (200px wide) and a right content panel (remaining width, white card).

Left sub-nav: vertical list of tabs, each 14px text with 12px vertical padding: "Account" (active, navy bold text with a light navy background pill/highlight behind it), "Notifications" (inactive, gray text), "Security" (inactive, gray text).

Right content panel: white card, 12px radius, shadow, padding 40px, max-width 600px.

Top of panel: heading "Account Information" 18px bold navy. Below, an avatar upload row: circular avatar (72px, navy background, white initials "AR"), beside it a small outlined button "Change Photo" (navy border/text) and a text link "Remove" in gray below it.

Below, form fields stacked 16px gap: "Full Name" label + input showing "Amara Reyes", "Email" label + input showing "amara.reyes@email.com" with a small verified checkmark badge (green) beside it, "Phone" label + input showing "(512) 555-0100", "Language" label + dropdown showing "English" with chevron (V2 feature shown for completeness).

Below fields, a right-aligned solid navy "Save Changes" button, 8px radius, 44px height, positioned at the bottom of the panel with a top border separator above it.

Typography: panel heading 18px bold, field labels 13px medium, input text 15px.

Color usage: navy for active tab highlight and save button, green for the verified email badge, white panel on gray page background.

Spacing feel: calm, spacious settings-page feel — 16px between fields, 32px between the avatar section and the form fields below it.

Overall impression: a straightforward, unintimidating settings page — the user should feel in full control of their own information without any clutter.

END ━━━ ━━━

---

STITCH PROMPT: Notification Settings — /settings/notifications
━━━ ━━━

Design the notification preferences screen for Keystead at 1440px desktop width. Purpose: control which notifications a user receives. Layout: identical settings shell to Account Settings — left sub-nav (200px) with "Notifications" now active (navy bold, highlighted pill background), right content panel white card, 12px radius, shadow, padding 40px, max-width 600px.

Top of panel: heading "Notification Preferences" 18px bold navy, subtext below "Choose how you'd like to be notified about activity in Keystead" 14px gray.

Below, a master toggle row: white background, 1px border #E2E5EA, 8px radius, padding 16px, flex row space-between: left side text "Email Notifications" 15px medium navy with subtext "Receive updates via email" 13px gray below it; right side a toggle switch component, currently ON (navy filled toggle track, white circle knob positioned right).

Below the master toggle (V2 granular preview, shown for completeness): a section heading "Notification Types" 13px bold uppercase gray, below a list of category rows each with the same layout pattern (label + description left, toggle right), 1px border-bottom between rows, 16px vertical padding per row:
"Payments" / "Payment received, rent due reminders, overdue alerts" — toggle ON
"Maintenance" / "New requests and status updates" — toggle ON
"Leases" / "Lease expiration reminders" — toggle ON
"Team & Tenants" / "New tenant invites accepted, team changes" — toggle OFF (gray track, knob positioned left, demonstrating the off state)

Typography: panel heading 18px bold, row labels 15px medium, row descriptions 13px gray.

Color usage: navy for ON toggles, light gray #E2E5EA track for OFF toggles, white panel on gray background.

Spacing feel: clean list rhythm, 16px row padding, easy to scan and toggle quickly.

Overall impression: granular but not overwhelming control — the user should feel they can quickly dial in exactly what they want to hear about.

END ━━━ ━━━

---

STITCH PROMPT: Notifications Panel — (dropdown overlay from top bar bell icon)
━━━ ━━━

Design the notification dropdown panel for Keystead at 1440px desktop width, shown as an overlay anchored below the bell icon in the top bar (with the Dashboard screen visible and slightly dimmed/blurred behind it as context). Purpose: quick access to recent notifications.

Panel container: white background, 12px radius, shadow (pronounced dropdown shadow), width 380px, positioned top-right of the viewport just below the top bar, with a small triangular pointer/caret at the top pointing to the bell icon.

Top of panel: header row, padding 16px 20px, border-bottom #E2E5EA: "Notifications" 16px bold navy on left, "Mark all as read" text link 13px navy on right.

Below, a scrollable list of notification rows, each row padding 16px 20px, 1px border-bottom between rows, hover state implied:
Row 1 (unread, indicated by a small filled navy dot on the left edge and a very light navy tinted background #F5F8FC): icon badge (green dollar-sign circle) + text "Marcus Reed paid $1,450.00 for Unit 101" 14px #1A1D23, below it timestamp "2 hours ago" 12px gray.
Row 2 (unread): icon badge (amber wrench circle) + text "New maintenance request: Leaking kitchen faucet" 14px, timestamp "5 hours ago" 12px gray.
Row 3 (read, white background, no dot): icon badge (navy file circle) + text "Lease signed by David Kim for Unit 7" 14px, timestamp "Yesterday" 12px gray.
Row 4 (read): icon badge (red alert circle) + text "Payment overdue: David Kim, Unit 202" 14px, timestamp "2 days ago" 12px gray.

Bottom of panel: centered text link "View All" 13px navy, padding 12px, border-top separator.

Typography: header 16px bold, notification text 14px regular, timestamps 12px gray.

Color usage: light navy tint background for unread rows, colored icon badges (green/amber/navy/red) matching notification type, navy for links.

Spacing feel: compact but legible dropdown list, consistent 16px horizontal padding throughout.

Overall impression: a fast-glance inbox — unread items should visually pop against read ones without needing to read every word.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Dashboard — /portal
━━━ ━━━

Design the tenant portal home/dashboard screen for Keystead at 1440px desktop width. Purpose: give the tenant a quick view of what they owe and any open issues. Note: although this is described as mobile-first in the spec, this Stitch prompt is for the 1440px desktop version. Layout: a simpler top-nav app shell (not a sidebar, since the tenant portal has fewer sections) — white top bar, light gray main content below, centered content column max-width 900px.

Top bar: white background, height 64px, border-bottom #E2E5EA, padding 0 32px. Left: Keystead logo (navy, key icon). Center-right: simple nav links "Home" (active, navy bold with a small underline indicator), "Lease," "Payments," "Maintenance" — all 15px, inactive ones in #6B7280. Far right: notification bell icon with red dot, circular avatar "MR" with small chevron (dropdown menu).

Main content, light gray background #F7F8FA, padding 40px vertical, centered column.

Greeting: "Hi, Marcus" 26px bold navy, subtext below "Here's what's happening with your rental" 14px gray.

Below, a prominent hero card "Current Balance": white background, 12px radius, shadow, padding 32px, full width of the centered column. Inside: left side large text "You're all paid up" 20px bold green #2F9E44 with a small green checkmark-circle icon beside it (this is the good-standing state), below smaller text "$0.00 due · Next payment of $1,450.00 due Aug 1, 2026" 14px gray. Right side of this card: a large solid navy button "Pay Rent" with a dollar icon, 8px radius, 48px height, padding 16px 32px.

Below, a two-column row (equal width, 24px gap):
Card "Your Lease" — white, 12px radius, shadow, padding 24px: small building icon + "Unit 101, Maple Ridge Apartments" 15px bold navy, below "$1,450/mo · Lease ends Dec 31, 2026" 13px gray, below a text link "View Lease Details" navy with right-chevron icon.
Card "Maintenance Requests" — white, 12px radius, shadow, padding 24px: heading "Open Requests (1)" 15px bold navy. Below, one compact row: small wrench icon + "Broken mailbox lock" 14px, [gray outline "Open" pill] beside it. Below the row, a text link "Submit a Request" navy with plus icon.

Below that two-column row, full-width card "Recent Activity": white, 12px radius, shadow, padding 24px, heading "Recent Activity" 16px bold navy. Below, a simple list with colored dots: green dot + "Payment of $1,450.00 confirmed — Jul 1, 2026", navy dot + "Maintenance request submitted: Broken mailbox lock — Jul 10, 2026".

Typography: greeting 26px bold, hero balance text 20px bold, card headings 15-16px bold, body 14px, meta text 13px gray.

Color usage: green for the "paid up" good-standing message (this is the dominant positive-emotion color on this screen), navy for the Pay Rent CTA button and all headings/links, gray-outline for open ticket status.

Spacing feel: generous, calm, reassuring — this is the tenant's "everything is fine" home screen, so whitespace and the green good-standing message should dominate the emotional tone.

Overall impression: the tenant should feel instantly reassured about their standing and know exactly what to do next (pay rent, check lease, or report an issue) without any friction.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Lease View — /portal/lease
━━━ ━━━

Design the tenant's lease detail screen for Keystead at 1440px desktop width. Purpose: let the tenant view their full lease terms and download the document. Layout: same tenant portal shell (top nav with "Lease" now active), light gray main content, centered column max-width 900px, padding 40px vertical.

Page heading: "Your Lease" 24px bold navy, subtext "Unit 101, Maple Ridge Apartments" 14px gray below it.

Below, a two-column layout (55/45 split, 24px gap):

Left column, Card "Lease Terms" — white, 12px radius, shadow, padding 24px, heading "Lease Terms" 16px bold navy. Below, a clean 2-column key-value list, 12px row gaps: "Monthly Rent" / "$1,450.00" bold, "Lease Period" / "Jan 1 – Dec 31, 2026", "Rent Due" / "1st of each month", "Security Deposit" / "$1,450.00", "Late Fee Policy" / "$50 flat fee after 5-day grace period".

Right column, stacked cards:
Card "Document" — white, 12px radius, shadow, padding 24px, heading "Lease Document" 16px bold navy. Below, PDF thumbnail icon + "Lease_Agreement_Unit101.pdf" 14px, below a full-width solid navy button "Download Lease PDF" with download icon.
Card "Your Landlord" — white, 12px radius, shadow, padding 24px, heading "Contact" 16px bold navy. Below, avatar "AR" + "Amara Reyes" 14px bold, below mail icon + "amara.reyes@email.com" 13px gray, phone icon + "(512) 555-0100" 13px gray.

Typography: page heading 24px bold, card headings 16px bold, key-value pairs 13-15px.

Color usage: navy for download button and headings, white cards on gray background, consistent with rest of app.

Spacing feel: calm, document-reference feel — generous padding since this is a low-frequency "check my terms" screen, not a high-interaction one.

Overall impression: a clear, trustworthy record the tenant can reference anytime — no ambiguity about what they owe or when their lease ends.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Payments — /portal/payments
━━━ ━━━

Design the tenant payment history screen for Keystead at 1440px desktop width. Purpose: let the tenant view payment history and current balance. Layout: same tenant portal shell ("Payments" active in top nav), light gray main content, centered column max-width 900px, padding 40px vertical.

Page heading "Payments" 24px bold navy.

Below, a balance summary card: white, 12px radius, shadow, padding 32px, full width, flex row space-between: left side "Current Balance" 14px gray label above "$0.00" 32px bold green, below smaller text "Next payment: $1,450.00 due Aug 1, 2026" 13px gray; right side a solid navy "Pay Now" button, 8px radius, 48px height.

Below, heading "Payment History" 16px bold navy, then a table in white card container: columns "Date," "Amount," "Method," "Status," blank (receipt link) column. Rows:
"Jul 1, 2026 / $1,450.00 / Card •••• 4242 / [green Paid pill] / 'View Receipt' navy link"
"Jun 1, 2026 / $1,450.00 / Bank Transfer / [green Paid pill] / 'View Receipt' navy link"
"May 1, 2026 / $1,450.00 / Card •••• 4242 / [green Paid pill] / 'View Receipt' navy link"
"Apr 1, 2026 / $1,450.00 / Card •••• 4242 / [green Paid pill] / 'View Receipt' navy link"

Typography: balance figure 32px bold green, table headers 12px uppercase gray, body 14px, tabular numerals for all currency values.

Color usage: green for balance/paid states, navy for CTA button and receipt links.

Spacing feel: clean ledger feel, generous 16px row padding.

Overall impression: the tenant should trust this as an accurate, easy-to-reference financial record of their rent payments.

END ━━━ ━━━

---

STITCH PROMPT: Make a Payment — /portal/payments/pay
━━━ ━━━

Design the rent payment/checkout screen for Keystead at 1440px desktop width. Purpose: let the tenant pay rent via Stripe (card or ACH). Layout: same tenant portal shell, but this screen uses a focused centered single-column layout (not the full-width dashboard pattern) since it's a checkout flow — max-width 480px card, centered horizontally and vertically-ish in the content area, padding 40px vertical around it.

Card: white background, 12px radius, shadow, padding 40px.

Top: heading "Pay Rent" 22px bold navy, centered. Below, an amount summary block, centered: "Amount Due" 13px gray label, below "$1,450.00" 36px bold navy (large, prominent, this is the focal point of the screen), below small text "Unit 101 · Maple Ridge Apartments" 13px gray.

Below, a horizontal segmented tab control, full width, two options: "Card" (active, navy filled/underlined tab) and "Bank Transfer (ACH)" (inactive, gray tab) — styled as two equal-width tab buttons with a bottom border indicator under the active one.

Below tabs (showing Card state active): a saved payment method option shown as a selectable card: light gray background #F7F8FA, 8px radius, padding 16px, flex row with a small credit-card icon, text "Visa •••• 4242" 14px medium, "Expires 08/28" 12px gray, and a radio button selected (navy filled circle) on the right. Below that, a text link "+ Use a different card" in navy 13px, implying an alternate Stripe Elements card input would appear if clicked.

Below, a full-width solid navy button "Pay $1,450.00," white bold text, 8px radius, 52px height (slightly taller than standard buttons to emphasize importance).

Below the button, small centered trust text: a small lock icon + "Payments processed securely via Stripe" in 12px #9CA3AF.

Show a secondary "success state" description for completeness: after payment, the card content would be replaced with a centered green checkmark-circle icon (64px, green #2F9E44 icon in light green circle background), heading "Payment Successful" 22px bold navy centered below it, subtext "Your payment of $1,450.00 has been received" 14px gray centered, and a solid navy button "View Receipt" plus a text link "Back to Payments" below it.

Typography: amount 36px bold (largest text on screen, intentionally), heading 22px bold, method details 14px, trust text 12px.

Color usage: navy for the pay button and amount, light gray for the saved-method selection card background, green reserved entirely for the success confirmation state.

Spacing feel: focused and uncluttered — this is a checkout flow, so minimize distractions, generous 40px card padding, single clear path to the primary action.

Overall impression: a fast, trustworthy, Stripe-quality checkout experience — the tenant should feel zero friction and complete confidence that their payment is secure.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Maintenance List — /portal/maintenance
━━━ ━━━

Design the tenant's maintenance request list screen for Keystead at 1440px desktop width. Purpose: view and track the tenant's own maintenance requests. Layout: same tenant portal shell ("Maintenance" active), light gray main content, centered column max-width 900px, padding 40px vertical.

Header row: "Maintenance Requests" 24px bold navy on left, solid navy "+ New Request" button on right with plus icon.

Below, a vertical stack of ticket cards, 16px gap between cards, each card: white background, 12px radius, shadow, padding 20px, flex row layout — left side a small colored icon badge (wrench icon in a circular badge colored by priority: red circle for Urgent, amber for High/Medium, gray for Low), center content: title "Broken mailbox lock" 15px bold navy, below "Submitted Jul 10, 2026" 13px gray, right side a status pill badge [gray outline "Open"] and a small right-chevron icon indicating clickability.

Show 3 example cards: 
Card 1: gray priority icon, "Broken mailbox lock," submitted Jul 10, 2026, [gray outline "Open" pill].
Card 2: amber priority icon, "Dishwasher not draining," submitted Jun 20, 2026, [blue "In Progress" pill].
Card 3: gray priority icon, "Squeaky bedroom door," submitted Jun 1, 2026, [green "Resolved" pill].

Empty state design note (described for the case with zero requests): centered illustration — a simple line-art wrench/checklist icon in navy/gray tones inside a circular badge, heading "No maintenance requests" 18px bold navy centered, subtext "Something need fixing? Let your landlord know" 14px gray centered, and a solid navy "Submit a Request" button below, centered.

Typography: page heading 24px bold, card title 15px bold, meta text 13px gray, status pills 12px medium.

Color usage: priority-colored icon badges (red/amber/gray) provide quick visual scanning, status pills use the same gray-outline/blue/green progression as the landlord-side queue for consistency.

Spacing feel: card-list rhythm, comfortable 16px gaps, each card feels substantial and tappable.

Overall impression: the tenant should be able to quickly see the status of everything they've reported without confusion.

END ━━━ ━━━

---

STITCH PROMPT: Submit Maintenance Request — /portal/maintenance/new
━━━ ━━━

Design the maintenance request submission form for Keystead at 1440px desktop width. Purpose: let the tenant report a maintenance issue. Layout: same tenant portal shell, centered content, max-width 640px card, white background, 12px radius, shadow, padding 40px, centered on light gray background.

Top: heading "Submit a Maintenance Request" 22px bold navy, subtext "Let your landlord know what needs attention" 14px gray.

Form fields stacked 20px gap:
"Title" label above text input, placeholder "e.g. Leaking kitchen faucet."
"Description" label above a textarea, 5 rows tall, placeholder "Describe the issue in detail — when did it start, how severe is it..."
"Priority" label above a horizontal chip/segmented selector with 4 options: "Low" (gray outline chip), "Medium" (amber outline chip), "High" (amber-orange outline chip), "Urgent" (red outline chip) — showing "Medium" as currently selected/filled state (amber filled background, white text) while others remain outlined/unselected.
"Photos (optional)" label above a dashed-border upload drop zone, 8px radius, light gray background #F7F8FA, height 140px, centered content: upload-cloud icon (navy), text "Drag photos here or " + "browse" navy link, helper text below "JPG or PNG, up to 5 photos" 12px gray. Below the drop zone, show 2 small uploaded photo thumbnails (80x80px, 8px radius) with small "X" remove icons in the top-right corner of each, demonstrating the post-upload state.

Bottom of card: button row, right-aligned, 12px gap — outlined "Cancel" button and solid navy "Submit Request" button, both 8px radius, 44px height.

Typography: heading 22px bold, field labels 13px medium, input/textarea text 15px, chip labels 13px medium.

Color usage: amber for the selected Medium priority chip (demonstrating the interactive selected state), navy for the submit button, light gray for the upload drop zone background.

Spacing feel: comfortable single-column form, 20px between fields, feels quick to fill out despite having a few fields.

Overall impression: a low-friction way for a tenant to report a problem — the priority chip selector makes severity communication fast and visual rather than requiring a dropdown click.

END ━━━ ━━━

---

STITCH PROMPT: Maintenance Detail (Tenant View) — /portal/maintenance/:id
━━━ ━━━

Design the tenant-side maintenance ticket detail screen for Keystead at 1440px desktop width. Purpose: let the tenant track status and communicate about their specific request. Layout: same tenant portal shell, centered column max-width 700px, padding 40px vertical.

Back link at top: "← Back to Maintenance" text link, navy, 14px, with left-arrow icon.

Below, header: ticket title "Broken mailbox lock" 22px bold navy, subtitle "Submitted Jul 10, 2026" 13px gray below.

Below, a status progress indicator: a horizontal 4-step bar showing "Open → In Progress → Resolved → Closed," rendered as connected circular step markers with labels beneath, where "Open" is filled navy (current/active step, larger ring) and the remaining three are outlined gray with gray labels, connected by a gray line (with the segment before the active step, if any, filled navy — here since Open is step 1, no segment is filled navy yet, just the first circle).

Below the progress bar, Card "Description" — white, 12px radius, shadow, padding 24px: body text 14px: "The lock on my mailbox is broken and won't latch shut. Mail has been falling out." 

Below, Card "Photos" — white, 12px radius, shadow, padding 24px, heading "Photos (1)" 16px bold navy, below a single thumbnail image 150x150px, 8px radius.

Below, Card "Comments" — white, 12px radius, shadow, padding 24px, heading "Comments" 16px bold navy. Below, one comment entry: avatar "AR" (navy, landlord) + "Amara Reyes (Landlord)" bold 13px + "Jul 11, 10:15 AM" gray 12px, text below "Thanks for reporting this — I'll have it fixed by end of week." Below the thread, a comment input box, rounded, placeholder "Write a comment...", with a small solid navy "Post" button.

Typography: title 22px bold, card headings 16px bold, body/comment text 14px, step labels 12px.

Color usage: navy for the active/completed progress steps and comment button, gray for pending future steps, navy avatar circle for landlord comments to distinguish from the tenant's own (which would appear in a lighter/different tone).

Spacing feel: calm, conversational, card-based — consistent with the landlord-side maintenance detail screen for a cohesive cross-role experience.

Overall impression: the tenant should feel heard and informed — the progress bar in particular gives a satisfying sense of "my request is being handled" even before it's resolved.

END ━━━ ━━━

---

STITCH PROMPT: Tenant Account Settings — /portal/settings
━━━ ━━━

Design the tenant's account settings screen for Keystead at 1440px desktop width. Purpose: manage personal profile, emergency contact, and notification preferences. Layout: same tenant portal shell (top nav, "Settings" accessible via avatar dropdown rather than main nav), light gray main content, centered column max-width 600px, padding 40px vertical. Use a single-column card layout (simpler than the landlord's tabbed settings, since tenant has fewer settings categories) — white card, 12px radius, shadow, padding 40px.

Top: heading "Account Settings" 20px bold navy.

Section 1 "Profile": label 13px bold uppercase gray. Below, avatar row (circular avatar "MR" 64px navy background white initials, "Change Photo" outlined button beside it). Below, fields: "Full Name" input showing "Marcus Reed", "Phone" input showing "(512) 555-0142", "Email" read-only grayed input showing "marcus.reed@gmail.com" with small lock icon (email not editable, matches spec).

Section 2 "Emergency Contact": label. Below, fields: "Contact Name" input showing "Diane Reed", "Contact Phone" input showing "(512) 555-0199", "Relationship" input showing "Mother."

Section 3 "Notifications": label. Below, a toggle row matching the landlord notification settings style: "Email Notifications" label + description "Receive updates about payments and maintenance" + toggle switch (ON, navy filled).

Below all sections, a divider, then a right-aligned solid navy "Save Changes" button.

At the very bottom of the page (outside the card), a centered text link "Log Out" in #D64545 (red, since it's an account-exit action), 14px, underlined.

Typography: heading 20px bold, section labels 13px bold uppercase gray, field labels 13px medium, input text 15px.

Color usage: navy for save button, red exclusively for the logout link at the bottom, white card on gray background.

Spacing feel: calm, straightforward, 32px between sections, matching the landlord settings rhythm for consistency across the app.

Overall impression: the tenant should feel this is a simple, complete place to manage their own information without any clutter or confusion.

END ━━━ ━━━

---

STITCH PROMPT: 404 Not Found — (catch-all route)
━━━ ━━━

Design the 404 error page for Keystead at 1440px desktop width. Purpose: inform the user the page doesn't exist and route them back to safety. Layout: full viewport, white background #FFFFFF, single centered column of content, vertically and horizontally centered on the page, no sidebar or nav (standalone error screen), max-width 480px content block.

Content, top to bottom, all centered: a large illustration — simple line-art style depicting a house with a small navy "?" mark or a broken-path icon, navy and light gray tones, approximately 160px tall. Below, large numeral "404" in 64px bold navy, letter-spaced slightly. Below, heading "Page not found" 22px bold #1A1D23. Below, body text "The page you're looking for doesn't exist or may have been moved." 15px #6B7280, centered, max-width 360px. Below, a solid navy button "Go to Dashboard," white text, 8px radius, 48px height, padding 16px 32px, centered.

Typography: numeral 64px bold, heading 22px bold, body 15px regular.

Color usage: navy dominates (illustration accents, numeral, button), gray for supporting text, white background throughout — kept minimal and calm rather than alarming.

Spacing feel: generous whitespace, nothing crowded — this should feel like a gentle dead-end, not a jarring error.

Overall impression: the user should feel mildly redirected rather than alarmed, with an obvious, single clear path back into the app.

END ━━━ ━━━

---

STITCH PROMPT: 500 Server Error — (error boundary, any route)
━━━ ━━━

Design the 500 server error page for Keystead at 1440px desktop width. Purpose: gracefully communicate a system failure. Layout: identical structure to the 404 page for visual consistency — full viewport white background, centered column, max-width 480px.

Content, centered: illustration — a simple line-art icon of a gear or cloud with a small crack/warning mark, navy and amber tones, approximately 160px tall. Below, heading "Something went wrong" 24px bold #1A1D23 (no large numeral this time, since 500 errors are less "nameable" to a user than 404). Below, body text "We're having trouble loading this page. Please try again in a moment." 15px #6B7280, centered, max-width 360px. Below, two buttons side by side, 12px gap: solid navy "Try Again" button (white text, 8px radius, refresh icon to the left of text) and an outlined "Go to Dashboard" button (navy border/text, white background).

Typography: heading 24px bold, body 15px regular, button text 15px medium.

Color usage: navy and a touch of amber in the illustration to signal caution without alarm, navy for the primary retry button, white background throughout.

Spacing feel: calm and generous, matching the 404 page exactly for consistency.

Overall impression: reassuring rather than technical — the user should feel confident that trying again will likely fix things, with no scary red error text or stack traces visible.

END ━━━ ━━━

STITCH PROMPT: Lease Signature — /portal/lease/sign, /leases/:id/sign
━━━ ━━━
Design the Lease Signature screen at 1440px desktop width for Keystead. Purpose: capture an in-app acknowledgment signature (not a certified legal e-signature) from a tenant or landlord on a lease document.
Layout: Centered single-column content, max-width 720px, on background #F7F8FA. White card container (12px radius, 24px padding, subtle shadow 0 1px 3px rgba(0,0,0,0.08)).
Top navigation: Same shared shell as the portal/dashboard depending on role — simplified top bar with Keystead logo (navy #1E3A5F) and a "Cancel" text link (Text Secondary #6B7280) top right that returns to the lease view.
Content, top to bottom inside the card:

H2 heading "Sign Your Lease" in Text Primary #1A1D23, Inter 700, 24px.
Lease summary recap box: light gray background #F7F8FA, 8px radius, padding 16px, showing key terms in a 2-column key-value grid: "Property" → "Maple Grove Apartments, Unit 4B", "Term" → "Aug 1, 2026 – Jul 31, 2027", "Monthly Rent" → "$1,450.00", "Security Deposit" → "$1,450.00".
Disclosure banner: amber #E8A33D left border accent, light amber background tint, icon (info circle) + text in Text Primary: "This is an electronic acknowledgment signature. It is not a certified legal e-signature service."
Signature area label: "Draw your signature below" in Text Secondary, 14px.
Signature canvas: white box with dashed #E2E5EA border, 2px, 160px height, full card width, faint baseline guide line at bottom third, placeholder ghost text "Sign here" in very light gray centered when empty.
Toggle link below canvas: "Type your name instead" (Primary Light #3B6EA5 text link).
Button row: "Clear" (white background, navy border/text, 8px radius) on the left; "Submit Signature" (solid navy #1E3A5F, white text, disabled/grayed state shown as #E2E5EA background with #6B7280 text until canvas has a mark) on the right.
Small footer text: "Signed on [date] from IP [xxx.xxx.xxx.xxx]" style disclosure shown only in a secondary "already signed" state variant — show this as a muted confirmation banner example below the button row for design reference, green #2F9E44 checkmark icon + text "You signed this lease on July 10, 2026."

Typography: Inter throughout; heading 24px/700, body 15px/400, disclosure text 13px/500.
Spacing feel: Comfortable, generous padding, single focal action.
Impression: Should feel simple, trustworthy, and low-friction — like signing a modern digital form, not a legal ordeal.
END ━━━ ━━━
STITCH PROMPT: Messages / Inbox (Landlord/PM view) — /messages
━━━ ━━━
Design the Messages inbox screen at 1440px for the Landlord/Property Manager app shell. Purpose: list all message threads, one per lease/tenant.
Layout: Standard app shell — left sidebar (240px, navy #1E3A5F background, white text, nav items: Dashboard, Properties, Leases, Payments, Maintenance, Tenants, Applications, Vendors, "Messages" highlighted/active with a lighter navy #3B6EA5 background pill, Team, Reports) + top bar (white, search icon, notification bell with red dot, avatar "Sarah Coleman" with dropdown chevron) + main content area on #F7F8FA background.
Main content:

Page header: H1 "Messages" (24px/700, Text Primary).
Thread list: full-width white card list, each row 72px height, divided by 1px #E2E5EA borders, padding 16px 24px:

Row 1 (unread, bold text, small navy dot indicator left of avatar): Avatar circle "JT" initials, name "James Torres — Unit 4B, Maple Grove," last message preview "Thanks, I'll have the payment in by Friday" in Text Secondary, timestamp "2:14 PM" top right, unread bold styling.
Row 2: Avatar "AL", "Amara Lewis — Unit 2A, Birchwood Court," preview "Is the maintenance guy coming today?", timestamp "Yesterday", read/normal weight.
Row 3: Avatar "DK", "Daniel Kim — Unit 1, Sunset Duplex," preview "Got it, thank you!", timestamp "Jul 12", read/normal weight.


Empty state (shown as alternate reference): centered illustration (simple line-art speech bubble), text "No messages yet," subtext "Conversations with your tenants will appear here."

Colors: unread dot in Primary Light #3B6EA5; hover state on rows shows a very light navy tint background.
Typography: thread names 15px/600, previews 14px/400 Text Secondary, timestamps 13px Text Secondary.
Spacing: comfortable list density, clear visual separation between read/unread.
Impression: Should feel like a clean, simple inbox — closer to a lightweight messaging app than a full chat client.
END ━━━ ━━━
STITCH PROMPT: Messages / Inbox (Tenant view) — /portal/messages
━━━ ━━━
Design the Tenant Portal Messages screen at 1440px (designed mobile-first in spec, but render desktop per Stitch constraints). Purpose: tenant's view of their single conversation thread with their landlord/PM.
Layout: Tenant portal shell — simplified top nav (white bar, Keystead logo left, nav links "Home / Lease / Payments / Maintenance / Messages" with Messages active/underlined in navy #1E3A5F, avatar right) + centered single-column content max-width 720px on #F7F8FA background.
Content:

Since tenants typically have one landlord/PM contact per lease, show a single conversation preview card rather than a list: white card, 12px radius, padding 20px, avatar "SC" (Sarah Coleman, landlord), name "Sarah Coleman — Property Manager," last message preview "Sounds good, I'll send someone over Thursday morning," timestamp "10:32 AM," entire card clickable with a subtle hover shadow increase, right-aligned chevron icon.
Below it, empty state variant shown for reference: illustration + "No messages yet" + subtext "Message your landlord about anything — questions, updates, or requests."

Colors: card border #E2E5EA, hover shadow 0 4px 12px rgba(0,0,0,0.06).
Typography: name 15px/600 Text Primary, preview 14px/400 Text Secondary.
Impression: minimal, single clear entry point — no clutter since tenants only have one thread.
END ━━━ ━━━
STITCH PROMPT: Message Thread — /messages/:leaseId
━━━ ━━━
Design the Message Thread screen at 1440px, usable by both Landlord/PM and Tenant roles (design the Landlord/PM variant with full app shell; note the Tenant variant uses the simplified portal shell instead, same central chat layout). Purpose: real-time-style 1:1 messaging tied to a specific lease.
Layout: App shell (sidebar + top bar as in Messages inbox) + main content split into a header bar and a chat panel.
Chat panel content, top to bottom:

Thread header: white bar, bottom border #E2E5EA, back-arrow icon (chevron left) + avatar "JT" + name "James Torres" (Text Primary, 16px/600) + subtext "Unit 4B, Maple Grove" (Text Secondary, 13px) left-aligned; padding 16px 24px.
Message scroll area: background #F7F8FA, padding 24px, vertical stack of message bubbles with generous 12px gaps:

Received bubble (left-aligned): white background, #E2E5EA border, 12px radius (flat corner on bottom-left), max-width 60%, text "Hi, just wanted to check — is the leaky faucet in the bathroom something you can send someone for this week?" 15px Text Primary, small timestamp "9:02 AM" below in 12px Text Secondary.
Sent bubble (right-aligned): Primary navy #1E3A5F background, white text, 12px radius (flat corner bottom-right), "Yes! I've got a plumber scheduled for Thursday morning, should be all fixed by then." timestamp "9:15 AM" with a small double-checkmark read receipt icon in a lighter shade.
Received bubble: "Perfect, thank you so much!" timestamp "9:16 AM".


Message input bar: fixed at bottom of chat panel, white background, top border #E2E5EA, padding 16px 24px: rounded text input (full width minus button, placeholder "Type a message...", 8px radius, #E2E5EA border) + circular "Send" button (navy #1E3A5F background, white paper-airplane icon) to the right.

Colors: sent bubbles navy #1E3A5F/white text; received bubbles white/#1A1D23 text with #E2E5EA border; read receipt checkmarks in a light blue-gray tint over navy.
Typography: message text 15px/400, timestamps 12px/400 Text Secondary.
Spacing feel: comfortable, generous bubble padding (12px vertical, 16px horizontal), clear visual separation between sender/receiver via alignment and color alone (no avatars repeated per bubble).
Impression: Should feel like a clean, modern messaging interface — closer to iMessage/Slack DM simplicity than a cluttered enterprise chat tool.
END ━━━ ━━━
STITCH PROMPT: Create / Edit Listing — /units/:unitId/listing
━━━ ━━━
Design the Create/Edit Listing screen at 1440px for the Landlord app. Purpose: build the public-facing marketing page for a vacant unit.
Layout: App shell (sidebar + top bar) + main content as a two-column layout: left column form (60% width), right column live preview panel (40% width, sticky).
Left column — form, top to bottom:

Breadcrumb: "Units > Unit 4B > Listing" in Text Secondary, 13px.
H1 "Edit Listing" (24px/700 Text Primary).
Section "Description": label "Unit Description," large textarea (160px height, #E2E5EA border, 8px radius, placeholder text visible as sample content already filled: "Bright and spacious 2-bedroom unit in the heart of Maple Grove. Recently renovated kitchen, in-unit laundry, and a private balcony overlooking the courtyard. Walking distance to shops and transit.").
Section "Photos": label "Photos," a horizontal row of 4 photo thumbnail cards (120x90px, 8px radius) showing sample interior/exterior shots with a small drag-handle icon top-left of each for reordering, plus a 5th dashed-border "+" upload tile.
Section "Visibility": toggle switch labeled "Publish this listing" — shown in the ON state, navy #1E3A5F fill, white circle knob on right.
"Copy Public Link" button (secondary style, white background, navy border/text, link icon) shown active since listing is published, displaying a small inline text below reading "keystead.app/listings/8f3a2b" in Primary Light #3B6EA5.
Bottom action bar: "Cancel" text link + "Save Changes" primary navy button.

Right column — live preview panel:

Sticky card, white background, #E2E5EA border, 12px radius, padding 20px, labeled "Preview" in small uppercase Text Secondary at top.
Inside: miniature rendering of the public listing — photo carousel placeholder image, "2BR/1BA in Maple Grove Apartments" title, "$1,450/mo" in large bold navy text, spec row icons (bed/bath/sqft: "2 bed · 1 bath · 850 sqft"), truncated description text, and a grayed-out "Interested? Contact the landlord" form mockup at the bottom to show context.

Colors: form section labels in Text Secondary #6B7280; toggle ON state navy #1E3A5F; preview panel rent price in navy bold.
Typography: Inter throughout; section labels 13px/600 uppercase letter-spacing; body/textarea text 15px/400.
Spacing: comfortable two-column layout with 32px gutter between columns.
Impression: Should feel like a lightweight page builder — practical and WYSIWYG, giving the landlord confidence about what prospective tenants will see.
END ━━━ ━━━
STITCH PROMPT: Public Listing Page — /listings/:id
━━━ ━━━
Design the Public Listing Page at 1440px. Purpose: an unauthenticated, marketing-style page where prospective tenants view a vacant unit and submit interest. This screen should NOT use the internal app shell (no sidebar) — it's a standalone public page.
Layout: Full-width marketing layout, single column content max-width 960px centered, generous white space, background #FFFFFF.
Top: Minimal header bar — just the Keystead logo (navy #1E3A5F) centered or left-aligned, no nav links, no login prompt (keep it distraction-free for the visitor).
Content, top to bottom:

Large photo carousel: full-width hero image (1440x600px equivalent proportion), rounded corners 12px, showing a bright modern apartment interior, with small dot indicators at the bottom center and left/right chevron arrows for navigation, plus a small "1/6" counter badge top-right of the image in a semi-transparent dark pill.
Below the image: two-column layout — left (65%) has the unit details, right (35%) has the contact/interest form as a sticky card.
Left column: H1 "2 Bedroom, 1 Bath — Maple Grove Apartments" (28px/700 Text Primary), address subtext "Unit 4B, 118 Maple Grove Lane, Springfield, IL" (Text Secondary, 15px), large bold price "$1,450/month" (32px/700, Primary navy #1E3A5F) with small "+ utilities" caption. Spec row with icons: bed icon "2 Bedrooms," bath icon "1 Bathroom," ruler icon "850 sqft" — laid out horizontally with dividers. Below, "About this unit" heading (18px/600) and the full description paragraph (15px/400 Text Secondary): "Bright and spacious 2-bedroom unit in the heart of Maple Grove..."
Right column (sticky card, white background, #E2E5EA border, 12px radius, padding 24px, shadow): heading "Interested in this unit?" (16px/600), form fields stacked vertically: "Your Name" text input, "Email" input, "Phone" input, "Message" textarea (placeholder: "I'd love to schedule a viewing..."), primary button "Submit Interest" (full-width, navy #1E3A5F, white text, 8px radius).
Footer: simple gray text row, "Powered by Keystead," small links "Privacy · Terms."

Colors: price in navy bold; form button navy; card borders #E2E5EA; background white for a clean, trustworthy, "real listing site" feel rather than the internal dashboard's cooler gray tone.
Typography: larger, more marketing-oriented type scale than internal app screens — H1 28-32px.
Spacing: spacious, generous margins, breathing room typical of a listings/real-estate site (think Zillow-lite).
Impression: Should feel like a polished, trustworthy real-estate listing page a stranger would feel comfortable submitting their contact info to — distinctly more "public web" in tone than the internal navy dashboard.
END ━━━ ━━━
STITCH PROMPT: Listing Leads — /properties/:id/leads
━━━ ━━━
Design the Listing Leads screen at 1440px within the Landlord app shell. Purpose: review inbound contact-form submissions from public listing pages.
Layout: Standard app shell (sidebar + top bar) + main content, single column with header and table.
Content:

Breadcrumb: "Maple Grove Apartments > Leads" (Text Secondary, 13px).
H1 "Listing Leads" (24px/700).
Subtext: "People who've expressed interest in your vacant units" (15px Text Secondary).
Table (white card container, #E2E5EA border, 12px radius): columns "Name," "Contact," "Unit," "Message," "Submitted," and an action column.

Row 1: "Priya Nair" | email icon + "priya.nair@email.com", phone icon + "(217) 555-0148" | "Unit 4B" | truncated message "Hi, is this still available? I'd love to..." | "Jul 14, 10:22 AM" | button "Convert to Application" (small secondary navy-outline button).
Row 2: "Marcus Webb" | "marcus.webb@email.com" | "Unit 2A" | "Can I schedule a tour this weekend?" | "Jul 13, 4:05 PM" | "Convert to Application" button.
Row 3: "Elena Rossi" | "elena.r@email.com" | "Unit 4B" | "What's the pet policy?" | "Jul 12, 8:41 AM" | "Convert to Application" button.


Empty state (reference): illustration of an empty inbox tray, text "No leads yet," subtext "Publish a listing to start collecting interest from prospective tenants."

Colors: table header row background #F7F8FA, row hover state light navy tint, contact icons in Text Secondary, convert button navy outline/text on white.
Typography: table body 14px/400, names 14px/600.
Spacing: comfortable table row height (56px), clear column alignment.
Impression: Should feel like a lightweight CRM inbox — simple, scannable, action-oriented.
END ━━━ ━━━
STITCH PROMPT: Rental Application Form — /apply/:token
━━━ ━━━
Design the public Rental Application Form at 1440px. Purpose: let a prospective tenant submit a self-reported application via a tokenized public link. No app shell — standalone public page, same minimal header treatment as the Public Listing Page.
Layout: Centered single column, max-width 720px, generous padding, background #F7F8FA.
Content, top to bottom:

Minimal header: Keystead logo centered, small unit context banner below it — light navy tinted box, 8px radius, text "Applying for: Unit 4B, Maple Grove Apartments · $1,450/month."
H1 "Rental Application" (24px/700).
White card container (12px radius, padding 32px, #E2E5EA border) containing the form, divided into clearly labeled sections with 24px gaps between sections:

Section "Personal Information": Full Name input, Email input, Phone input — each with label above, 8px radius, #E2E5EA border, comfortable 44px height.
Section "Employment": Employer Name input, Monthly Income input (formatted with a "$" prefix icon inside the field).
Section "Prior Address": Previous Address textarea (2 lines).
Section "References": repeatable group — Reference 1 card (light gray background #F7F8FA, 8px radius, padding 16px) with Name, Phone, Relationship fields inline in a 3-column row; below it a text link with a "+" icon: "Add Another Reference" in Primary Light #3B6EA5.
Disclosure box: light gray background, small text (13px, Text Secondary): "This application is self-reported and does not include a formal credit or background check."
Primary button "Submit Application" (full-width, navy #1E3A5F, white text, 8px radius, 48px height).



Colors: section headings in Text Primary 16px/600; input labels 13px/500 Text Secondary; disclosure box muted gray tone to de-emphasize without hiding it.
Typography: Inter throughout, consistent with rest of app.
Spacing: generous section spacing (32px) to avoid feeling like a dense legal form despite covering a lot of fields.
Impression: Should feel approachable and trustworthy despite asking for personal/financial info — clean sectioning and plenty of white space prevent it from feeling like an intimidating wall of fields.
END ━━━ ━━━
STITCH PROMPT: Applications Dashboard — /applications
━━━ ━━━
Design the Applications Dashboard at 1440px within the Landlord app shell. Purpose: review and manage all submitted rental applications.
Layout: Standard app shell + main content, header with filter bar, then table.
Content:

H1 "Applications" (24px/700).
Filter bar row: Status filter pill-group with three options "All," "Pending" (active/selected, navy fill), "Approved," "Rejected" — pill-style tabs with the active one in navy #1E3A5F filled/white text, inactive ones white/navy-outline.
Table (white card, #E2E5EA border, 12px radius): columns "Applicant," "Unit," "Submitted," "Status."

Row 1: "Priya Nair" | "Unit 4B, Maple Grove" | "Jul 14, 2026" | Status badge "Pending" (amber #E8A33D background tint, amber text).
Row 2: "Marcus Webb" | "Unit 2A, Birchwood Court" | "Jul 13, 2026" | Status badge "Approved" (green #2F9E44 tint).
Row 3: "Devon Blake" | "Unit 1, Sunset Duplex" | "Jul 10, 2026" | Status badge "Rejected" (red #D64545 tint).


Rows are clickable (hover shows subtle background tint + right chevron icon appears).
Empty state (reference): illustration + "No applications yet" + subtext "Applications submitted through your listings will appear here."

Colors: status badges use tinted pill backgrounds matching semantic colors (amber/green/red at ~15% opacity with full-strength text color); table header row #F7F8FA background.
Typography: table text 14px, status badges 13px/600 uppercase-style pill text.
Spacing: comfortable row height 56px, clear filter pill spacing (8px gaps).
Impression: Should feel efficient and scannable — a hiring-pipeline-style status view landlords can triage quickly.
END ━━━ ━━━
STITCH PROMPT: Application Detail — /applications/:id
━━━ ━━━
Design the Application Detail screen at 1440px within the Landlord app shell. Purpose: review one full application and take an approve/reject/convert action.
Layout: App shell + main content as a single centered column, max-width 900px, with a sticky action bar at the top of the content area.
Content, top to bottom:

Breadcrumb: "Applications > Priya Nair."
Header row: H1 "Priya Nair" (24px/700) with status badge next to it (amber "Pending" pill), subtext "Applied for Unit 4B, Maple Grove Apartments · Submitted Jul 14, 2026" (Text Secondary).
Action bar (right-aligned, same row as header or just below): three buttons — "Reject" (white background, red #D64545 border/text), "Approve" (white background, green #2F9E44 border/text), "Convert to Lease" (solid navy #1E3A5F, white text, shown in a disabled/grayed state with tooltip note "Approve first" since this row's status is Pending).
White card sections below, each with a heading and a 2-column key-value grid, 24px padding, #E2E5EA border, 12px radius, 20px gap between cards:

"Personal Information" card: Email → "priya.nair@email.com", Phone → "(217) 555-0148".
"Employment" card: Employer → "Springfield General Hospital", Monthly Income → "$4,200.00".
"Prior Address" card: full address text.
"References" card: two sub-rows, each showing Name/Phone/Relationship plus a "Notes" textarea below each (light gray background, placeholder "Add notes after contacting this reference...") and a small "Save Notes" text button per reference.


Disclosure footer text: small gray text reiterating "Self-reported application — not a formal background check."

Colors: Approve button green outline; Reject button red outline; Convert button navy solid (or grayed when disabled); card backgrounds white with light gray reference-notes sub-sections.
Typography: card headings 16px/600; key-value labels 13px/500 Text Secondary; values 15px/400 Text Primary.
Spacing: comfortable card stacking with clear visual hierarchy between read-only data and the editable notes areas.
Impression: Should feel like a thorough but calm review screen — clear decision point up top, supporting detail organized below without overwhelming the landlord.
END ━━━ ━━━
STITCH PROMPT: Vendor Directory — /vendors
━━━ ━━━
Design the Vendor Directory screen at 1440px within the Landlord app shell. Purpose: maintain a private list of trusted contractors/handymen.
Layout: Standard app shell + main content, header with "+ Add Vendor" button, then table.
Content:

Header row: H1 "Vendors" (24px/700) left-aligned; "+ Add Vendor" primary button (navy #1E3A5F, white text, "+" icon, 8px radius) right-aligned.
Table (white card, #E2E5EA border, 12px radius): columns "Name," "Trade," "Phone," "Notes," and a "..." overflow menu column.

Row 1: "Rick Alvarez" | "Plumbing" | "(217) 555-0199" | "Fast response, reasonable rates" | "..." menu icon (three dots).
Row 2: "Bright Fix Electric" | "Electrical" | "(217) 555-0122" | "Licensed, used for panel upgrade" | "..." menu.
Row 3: "GreenScape Lawn Co." | "Landscaping" | "(217) 555-0177" | "Handles all seasonal lawn care" | "..." menu.


Clicking "..." reveals a small dropdown (shown as a design reference floating near row 1): white card, shadow, options "Edit" and "Delete" (Delete in red #D64545 text).
"Add Vendor" modal shown as a secondary reference panel: centered modal dialog, title "Add Vendor," fields Name, Trade (dropdown: Plumbing/Electrical/HVAC/Landscaping/General/Other), Phone, Notes (textarea), Cancel/Save button row.
Empty state (reference): illustration of a simple toolbox icon, text "No vendors saved yet," subtext "Keep a private list of contractors you trust for maintenance work," button "+ Add Your First Vendor."

Colors: table header background #F7F8FA; overflow menu icon in Text Secondary; delete option in red text within dropdown.
Typography: table text 14px/400, vendor names 14px/600.
Spacing: comfortable row height 56px, modal padding 24px.
Impression: Should feel like a simple, private personal address book — utilitarian and fast to scan, not overdesigned.
END ━━━ ━━━
