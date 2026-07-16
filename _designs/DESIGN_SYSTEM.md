# Keystead — DESIGN_SYSTEM.md

## 1. COLORS

### Light Mode (Primary Palette — Material 3-derived tokens, consistent across all screens)

```css
--color-primary: #022448;              /* Sidebar bg, primary buttons, headings, active nav, brand */
--color-on-primary: #ffffff;           /* Text/icons on primary bg */
--color-primary-container: #1e3a5f;    /* Hover state for primary, active sidebar item bg, secondary brand surfaces */
--color-on-primary-container: #8aa4cf; /* Text on primary-container */
--color-primary-fixed: #d5e3ff;        /* Light tinted backgrounds, badges */
--color-primary-fixed-dim: #adc8f5;    /* Icons/accents on primary bg (sidebar icons, avatars) */
--color-on-primary-fixed: #001c3b;     /* Text on primary-fixed */
--color-on-primary-fixed-variant: #2d486d; /* Secondary text on primary-fixed */

--color-secondary: #2c6197;            /* Links, secondary CTAs, accents */
--color-on-secondary: #ffffff;
--color-secondary-container: #91c2fe;  /* Selected/active pill backgrounds */
--color-on-secondary-container: #124f84; /* Text on secondary-container, link color */
--color-secondary-fixed: #d2e4ff;      /* Chip/badge backgrounds */
--color-secondary-fixed-dim: #a0c9ff;
--color-on-secondary-fixed: #001c37;
--color-on-secondary-fixed-variant: #05497d;

--color-tertiary: #002b09;             /* Rarely used text */
--color-on-tertiary: #ffffff;
--color-tertiary-container: #004413;
--color-on-tertiary-container: #4db95b;    /* Success text (paid, active, resolved) */
--color-tertiary-fixed: #8dfa94;           /* Success badge bg */
--color-tertiary-fixed-dim: #71dd7a;       /* Success badge bg (alt/darker) */
--color-on-tertiary-fixed: #002106;
--color-on-tertiary-fixed-variant: #005319; /* Success badge text */

--color-error: #ba1a1a;                /* Error text, destructive buttons, error icons */
--color-on-error: #ffffff;
--color-error-container: #ffdad6;      /* Error badge/banner backgrounds */
--color-on-error-container: #93000a;   /* Error badge/banner text */

--color-background: #f9f9ff;           /* App background */
--color-on-background: #191c22;        /* Default body text */
--color-surface: #f9f9ff;              /* Base surface */
--color-on-surface: #191c22;           /* Primary text on surface */
--color-on-surface-variant: #43474e;   /* Secondary/muted text, labels */
--color-surface-dim: #d8dae2;
--color-surface-bright: #f9f9ff;

--color-surface-container-lowest: #ffffff; /* Cards, modals, table containers (pure white) */
--color-surface-container-low: #f2f3fc;    /* Table header rows, subtle section bg */
--color-surface-container: #ecedf6;        /* Sidebar sub-elements, chips */
--color-surface-container-high: #e6e8f0;   /* Hover states, elevated chips */
--color-surface-container-highest: #e1e2ea; /* Avatars fallback bg, strong containers */

--color-outline: #74777f;              /* Icon default color, borders (medium) */
--color-outline-variant: #c4c6cf;      /* Default borders, dividers */

--color-inverse-surface: #2d3037;      /* Tooltips, dark chips on light bg */
--color-inverse-on-surface: #eff0f9;
--color-inverse-primary: #adc8f5;

--color-surface-variant: #e1e2ea;      /* Disabled input bg, subtle fills */
--color-surface-tint: #455f87;         /* Elevation tint overlay */
```

### Custom Hex Overrides (used outside the token system, appear literally in markup)

```css
--brand-navy: #1E3A5F;         /* Left-panel/hero backgrounds on auth screens */
--brand-navy-light: #EBF1F8;   /* Info banner backgrounds (invite, lease create) */
--gray-bg-alt: #F7F8FA;        /* Alternate page background (forms, tenant screens) */
--gray-bg-alt2: #f0f2f5;       /* Settings page canvas */
--gray-bg-alt3: #f3f4f6;       /* Lease detail page canvas */
--text-heading-dark: #1A1D23;  /* Headings on light-gray pages */
--text-body-gray: #6B7280;     /* Secondary body copy */
--text-muted-gray: #9CA3AF;    /* Placeholder/caption text */
--border-light: #E2E5EA;       /* Form input borders (custom, lighter than outline-variant) */
--error-red: #D64545;          /* Destructive actions/text (custom, distinct from --color-error) */
--success-green: #2F9E44;      /* Success states, confetti, confirmation icons */
--success-green-light: #E8F5EA;/* Success banner backgrounds */
--success-green-lighter: #EBFBEE; /* Success card bg (payment success) */
--warning-amber: #E8A33D;      /* Pending status pills */
--warning-amber-alt: #f59e0b;  /* Medium priority chip */
--warning-orange: #f97316;     /* High priority chip */
--info-blue-accent: #3B6EA5;   /* Focus rings, links (auth screens) */
```

---

## 2. TYPOGRAPHY

### Font Family
```css
font-family: 'Inter', sans-serif;
```
Google Fonts import (as found in every screen):
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
```

### Type Scale (exact values from Tailwind config, repeated identically across all screens)

| Token | Size | Line Height | Letter Spacing | Weight | Role |
|---|---|---|---|---|---|
| `display-lg` | 48px | 56px | -0.02em | 700 | Hero/landing display |
| `headline-lg` | 32px | 40px | -0.01em | 700 | Page H1 (desktop) |
| `headline-lg-mobile` | 24px | 32px | -0.01em | 700 | Page H1 (mobile) |
| `headline-md` | 24px | 32px | normal | 700 | Section H2 |
| `headline-sm` | 20px | 28px | normal | 700 | Card/H3 titles |
| `body-lg` | 18px | 28px | normal | 400 | Lead paragraph |
| `body-md` | 16px | 24px | normal | 400 | Default body text |
| `body-sm` | 14px | 20px | normal | 400 | Secondary body / helper text |
| `label-md` | 14px | 20px | 0.01em | 600 | Buttons, form labels |
| `label-sm` | 12px | 16px | normal | 600 | Badges, captions, uppercase eyebrow |
| `numeral-data` | 16px | normal | normal | 500 | Currency/tabular figures |

### Responsive Fluid Scaling (recommended clamp() additions for the responsive layer)
```css
--fs-display: clamp(2rem, 1.6rem + 2vw, 3rem);       /* 32px → 48px */
--fs-h1: clamp(1.5rem, 1.3rem + 1vw, 2rem);           /* 24px → 32px */
--fs-h2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);     /* 20px → 24px */
--fs-h3: clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem);   /* 18px → 20px */
--fs-body: 1rem;                                       /* 16px static */
--fs-small: 0.875rem;                                  /* 14px static */
```

### Font Weights Used
`400` (regular body), `500` (numeral-data), `600` (label-md/sm, semibold), `700` (headlines, bold), `800`/`900` (rare emphasis, seen in a few `font-black` cases).

---

## 3. SPACING SYSTEM

Base unit: **4px** (matches Tailwind's `spacing.base: "4px"`).

```css
--space-base: 4px;
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 48px;
--space-section-gap: 112px;   /* Marketing/landing section vertical rhythm */
--space-container-max: 1280px;
```

### Common repeating raw values found in markup
`p-4` (16px), `p-6` (24px), `p-8` (32px), `p-10` (40px), `px-lg py-md` (24px/16px card padding), gap-`md` (16px) grid gaps, `mb-xl` (48px) section spacing.

### Responsive Spacing Rules
```css
/* Desktop default */
.section-padding { padding: 112px 24px; }
.page-padding     { padding: 48px; }
.card-padding     { padding: 24px; }

/* Tablet (≤1024px) */
@media (max-width: 1024px) {
  .section-padding { padding: 64px 24px; }
  .page-padding     { padding: 24px; }
}

/* Mobile (≤640px) */
@media (max-width: 640px) {
  .section-padding { padding: 40px 16px; }
  .page-padding     { padding: 16px; }
  .card-padding     { padding: 16px; }
}
```

---

## 4. BORDER RADIUS

```css
--radius-default: 0.25rem;  /* 4px  — chips, small inline tags */
--radius-lg: 0.5rem;        /* 8px  — buttons, inputs, cards */
--radius-xl: 0.75rem;       /* 12px — modals, large cards, panels */
--radius-full: 9999px;      /* pills, avatars, badges, toggle switches */
```
Custom overrides seen: `rounded-[12px]` (maintenance ticket cards), `rounded-lg` used almost universally for buttons/inputs, `rounded-xl` for containers/modals.

---

## 5. SHADOWS

```css
--shadow-card: 0 1px 3px rgba(0,0,0,0.08);      /* Standard card elevation — used on nearly every card/table container */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);        /* Buttons, subtle */
--shadow-md: 0 4px 12px rgba(0,0,0,0.06);       /* Hover elevation (message rows) */
--shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1); /* Notification panel, dropdowns, modals */
--shadow-xl: 0 10px 25px rgba(0,0,0,0.15);      /* Record Payment modal */
--shadow-2xl: shadow-2xl (Tailwind default);    /* Browser-chrome dashboard mockup on landing page */
```

---

## 6. COMPONENT PATTERNS

### Buttons

**Primary**
```css
.btn-primary {
  background: var(--color-primary);        /* #022448 */
  color: var(--color-on-primary);           /* #ffffff */
  height: 44px–48px;
  padding: 0 24px;
  border-radius: 8px;
  font: 600 14px/20px Inter;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}
.btn-primary:hover { background: var(--color-primary-container); opacity: .9; }
.btn-primary:active { transform: scale(0.98); }
```

**Secondary / Outline**
```css
.btn-secondary {
  background: transparent;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 8px;
  padding: 0 24px; height: 44px;
}
.btn-secondary:hover { background: rgba(2,36,72,0.05); }
```

**Ghost / Text**
```css
.btn-ghost {
  background: transparent;
  color: var(--color-primary);
  font-weight: 600;
}
.btn-ghost:hover { text-decoration: underline; }
```

**Destructive**
```css
.btn-destructive { border: 1px solid var(--color-error); color: var(--color-error); background: #fff; }
.btn-destructive:hover { background: rgba(186,26,26,0.05); }
```

### Inputs / Textarea / Select
```css
.input, .textarea, .select {
  height: 44px–48px;             /* textarea auto/rows-based */
  padding: 0 16px;
  border: 1px solid var(--color-outline-variant); /* #c4c6cf, sometimes custom #E2E5EA */
  border-radius: 8px;
  background: #ffffff;
  font: 400 16px/24px Inter;
}
.input:focus {
  outline: none;
  border-color: var(--color-secondary);   /* or primary depending on screen */
  box-shadow: 0 0 0 2px rgba(59,110,165,0.15–0.2);
}
.input[readonly], .input:disabled {
  background: var(--color-surface-container-low);
  color: var(--color-on-surface-variant);
  cursor: not-allowed;
}
```

### Cards / Panels
```css
.card {
  background: var(--color-surface-container-lowest); /* #ffffff */
  border: 1px solid var(--color-outline-variant);
  border-radius: 12px;
  box-shadow: var(--shadow-card);
  padding: 24px;
}
```

### Top Nav Bar
```css
.top-nav {
  height: 64px;
  background: var(--color-surface-container-lowest);
  border-bottom: 1px solid var(--color-outline-variant);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px;
  position: sticky; top: 0; z-index: 40;
}
```
**Mobile collapsed state:** nav links hidden (`hidden md:flex`), replaced by hamburger icon trigger + search icon collapses into icon-only button; logo remains left-aligned.

### Sidebar (desktop) → Mobile Drawer
```css
.sidebar {
  width: 240px–256px;
  height: 100vh;
  background: var(--color-primary);
  position: fixed; left: 0; top: 0;
  padding: 16px–24px;
}
/* Mobile: transform off-canvas drawer */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
    z-index: 50;
    box-shadow: var(--shadow-lg);
  }
  .sidebar.open { transform: translateX(0); }
  .sidebar-backdrop {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.4);
    backdrop-filter: blur(4px);
    z-index: 49;
  }
  .main-content { margin-left: 0 !important; }
}
```

### Badges / Status Pills
```css
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px;
  border-radius: 9999px;
  font: 600 12px/16px Inter;
  text-transform: uppercase;
}
.badge-success { background: var(--color-tertiary-fixed); color: var(--color-on-tertiary-fixed-variant); }
.badge-warning { background: var(--warning-amber)/10; color: var(--warning-amber); border: 1px solid var(--warning-amber)/20; }
.badge-error   { background: var(--color-error-container); color: var(--color-on-error-container); }
.badge-neutral { border: 1px solid var(--color-outline); color: var(--color-outline); }
```

### Modals
```css
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 50; display:flex; align-items:center; justify-content:center; }
.modal {
  background: #fff; width: 100%; max-width: 480px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}
.modal-header { padding: 24px 32px; border-bottom: 1px solid var(--color-outline-variant); }
.modal-body { padding: 32px; max-height: 70vh; overflow-y: auto; }
.modal-footer { padding: 24px 32px; background: var(--color-surface-container-low); display:flex; justify-content:flex-end; gap:16px; }
/* Mobile: full-bleed bottom sheet */
@media (max-width: 640px) {
  .modal { max-width: 100%; width:100%; border-radius: 12px 12px 0 0; position:fixed; bottom:0; }
}
```

### Alerts / Banners
```css
.alert-error   { background: #FDECEC; border-left: 3px solid var(--error-red); color: var(--error-red); padding: 16px; border-radius: 8px; }
.alert-info    { background: var(--brand-navy-light); padding: 16px; border-radius: 8px; color: var(--color-primary); }
.alert-warning { background: #FFF8E1; border-left: 4px solid #FFB300; padding: 16px; }
.alert-success { background: var(--success-green-light); padding: 16px; border-radius: 8px; }
```

### Tables → Card List (mobile)
```css
table { width: 100%; border-collapse: collapse; }
thead { background: var(--color-surface-container-low); text-transform: uppercase; font-size: 12px; }
tbody tr { border-bottom: 1px solid var(--color-outline-variant); }
tbody tr:hover { background: var(--color-surface-container-low); }

/* Mobile: collapse to stacked cards */
@media (max-width: 768px) {
  table, thead, tbody, th, td, tr { display: block; width: 100%; }
  thead { display: none; }
  tr {
    background: #fff; border-radius: 12px; box-shadow: var(--shadow-card);
    margin-bottom: 12px; padding: 16px;
  }
  td {
    display: flex; justify-content: space-between;
    padding: 8px 0; border-bottom: none;
  }
  td::before { content: attr(data-label); font-weight: 600; color: var(--color-on-surface-variant); }
}
```

### Tabs → Scrollable (mobile)
```css
.tabs { display: flex; border-bottom: 1px solid var(--color-outline-variant); }
.tab { padding: 16px 32px; font-weight: 600; color: var(--color-on-surface-variant); }
.tab.active { color: var(--color-primary); border-bottom: 2px solid var(--color-primary); }

@media (max-width: 640px) {
  .tabs { overflow-x: auto; white-space: nowrap; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  .tabs::-webkit-scrollbar { display: none; }
  .tab { padding: 12px 20px; flex-shrink: 0; }
}
```

### AI Components (Chat Bubbles / Message Thread / Streaming Area)
```css
.chat-bubble-sent {
  background: var(--color-primary);          /* #022448 or #1E3A5F */
  color: #fff;
  border-radius: 16px 16px 2px 16px;
  padding: 12px 16px;
  max-width: 70%;
  box-shadow: var(--shadow-md);
}
.chat-bubble-received {
  background: var(--color-surface-container-highest); /* #e1e2ea */
  color: var(--color-on-surface);
  border-radius: 16px 16px 16px 2px;
  padding: 12px 16px;
  max-width: 70%;
  border: 1px solid var(--color-outline-variant);
}
.chat-typing-indicator {
  display: flex; gap: 4px; padding: 12px 16px;
  background: var(--color-surface-container-highest);
  border-radius: 16px 16px 16px 2px;
}
.chat-typing-indicator .dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--color-outline);
  animation: bounce 1.4s infinite ease-in-out;
}
.chat-typing-indicator .dot:nth-child(2) { animation-delay: 0.2s; }
.chat-typing-indicator .dot:nth-child(3) { animation-delay: 0.4s; }

.chat-input-bar {
  display: flex; align-items: center; gap: 12px;
  padding: 16px 24px;
  background: #fff;
  border-top: 1px solid var(--color-outline-variant);
}
.chat-input-field {
  flex: 1; height: 48px; border-radius: 9999px;
  background: var(--color-surface-container-low);
  border: none; padding: 0 20px;
}
.chat-send-btn {
  width: 44px; height: 44px; border-radius: 50%;
  background: var(--color-primary); color: #fff;
  display: flex; align-items: center; justify-content: center;
}

/* Streaming text / AI generation card */
.ai-streaming-text { position: relative; }
.ai-streaming-cursor {
  display: inline-block; width: 2px; height: 1em;
  background: var(--color-primary);
  animation: blink 1s step-end infinite;
}
.ai-generation-card {
  border: 1px dashed var(--color-outline-variant);
  border-radius: 12px; padding: 24px;
  background: var(--color-surface-container-low);
}
@keyframes blink { 50% { opacity: 0; } }
```

---

## 7. RESPONSIVE BREAKPOINT SYSTEM

```css
--bp-sm: 640px;
--bp-md: 768px;
--bp-lg: 1024px;
--bp-xl: 1280px;
--bp-2xl: 1536px;
```

| Layout | Desktop (≥1024px) | Tablet (768–1024px) | Mobile (<640px) |
|---|---|---|---|
| Sidebar | Fixed 240–256px, always visible | Collapsible/icon-only 72px or drawer | Off-canvas drawer, hamburger trigger |
| Top Nav | Full nav links inline | Condensed links | Hamburger + logo + avatar only |
| Card Grids | `grid-cols-3` / `grid-cols-4` | `grid-cols-2` | `grid-cols-1` |
| Tables | Full `<table>` | Full table with horizontal scroll | Card-list transform |
| Forms | 2-column grid (`grid-cols-2`) | 2-column or 1-column | 1-column, full-width inputs |
| AI Chat UI | Split view (list + thread, 320px + flex) | Thread full width, list as modal/back nav | Full-screen single thread, back button in header |
| Modals | Centered, max-width 480–640px | Centered, max-width 480px | Full-width bottom sheet |

---

## 8. MOBILE NAVIGATION PATTERN

**Type:** Off-canvas drawer (slide-in from left) triggered by hamburger icon.

```
Trigger: <button aria-label="Menu"><span class="material-symbols-outlined">menu</span></button>
Contents: Logo header → nav links (Dashboard, Properties, Leases, Payments, Maintenance, Tenants, Team, Reports) → divider → Settings/Support → profile footer
Open animation: transform: translateX(-100%) → translateX(0); duration 300ms; ease cubic-bezier(0.4,0,0.2,1); backdrop fades in (opacity 0→1, 200ms)
Close animation: reverse; tap on backdrop or Escape key closes
Bottom tab bar (alt pattern for tenant-facing screens): fixed bottom nav, 5 icons max, 64px height, active state = filled icon + primary color + label
```

---

## 9. TOUCH TARGETS

```css
--touch-target-min: 44px;      /* All buttons, icon buttons, nav items, checkboxes */
--touch-target-spacing: 8px;   /* Minimum gutter between adjacent interactive elements */
```
Applied rules:
- All icon-only buttons: `min-width: 44px; min-height: 44px;`
- Table row actions (`more_vert`), pagination buttons, toggle switches: 44×44px hit area even if visual icon is 20–24px.
- Mobile nav items: 48px height minimum with 8px vertical stacking gap.

---

## 10. LAYOUT PATTERNS

```css
--container-max: 1280px;         /* max-w-container-max, marketing pages */
--dashboard-container-max: 1440px; /* wide table/dashboard screens */
--content-narrow: 720px;          /* Forms: create lease, add property, applications */
--content-medium: 900px;          /* Tenant portal pages */

.layout-shell {
  display: flex;
}
.sidebar-fixed { width: 240px; position: fixed; }
.main-with-sidebar { margin-left: 240px; flex: 1; min-height: 100vh; }

.grid-cards-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.grid-cards-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.two-col-form { display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px; } /* e.g. lease detail 45/55 */
.two-col-editor { display: grid; grid-template-columns: 3fr 2fr; gap: 48px; } /* edit listing 60/40 */

@media (max-width: 1024px) {
  .sidebar-fixed { display: none; }
  .main-with-sidebar { margin-left: 0; }
  .grid-cards-3, .grid-cards-4 { grid-template-columns: repeat(2, 1fr); }
  .two-col-form, .two-col-editor { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .grid-cards-3, .grid-cards-4 { grid-template-columns: 1fr; }
}
```

---

## 11. TRANSITIONS AND ANIMATIONS

```css
--transition-fast: 150ms cubic-bezier(0.4,0,0.2,1);
--transition-base: 200ms cubic-bezier(0.4,0,0.2,1);
--transition-slow: 300–500ms cubic-bezier(0.4,0,0.2,1);
--transition-spring: 0.5s cubic-bezier(0.175,0.885,0.32,1.275); /* success check-mark pop */

/* Common utility transitions seen across screens */
.transition-all-200 { transition: all 200ms ease-in-out; }
button:active { transform: scale(0.95)–scale(0.98); }
.card:hover { transform: translateY(-1px)–translateY(-2px); box-shadow: elevated; }

/* Float animation (illustrations) */
@keyframes float { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-10px);} }
.animate-float { animation: float 6s ease-in-out infinite; }

/* Pulse (status dots / live indicators) */
.animate-pulse { animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite; }

/* AI streaming text reveal */
@keyframes fade-in-up { from { opacity:0; transform: translateY(10px);} to { opacity:1; transform: translateY(0);} }
.animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }

/* Loading spinner (button states) */
.animate-spin { animation: spin 1s linear infinite; }
```

---

## 12. ICON STYLE

**Library:** Material Symbols Outlined (Google)
```css
font-family: 'Material Symbols Outlined';
font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
```
Filled state (active/selected icons): `'FILL' 1`

| Context | Desktop Size | Mobile Size |
|---|---|---|
| Nav / sidebar icons | 24px | 24px |
| Inline body icons (labels) | 18–20px | 18px |
| Small badge/status icons | 14–16px | 14px |
| Large feature/illustration icons | 32–48px | 28–36px |
| FAB icon | 28px | 24px |

---

# 🌙 DARK MODE

Dark mode is implemented via `class="dark"` on `<html>`, using Material 3 dark-theme token inversions consistent with the light palette's role structure.

## Dark Mode Colors

```css
.dark {
  --color-primary: #adc8f5;                 /* inverse-primary → becomes primary in dark */
  --color-on-primary: #001c3b;
  --color-primary-container: #2d486d;
  --color-on-primary-container: #d5e3ff;
  --color-primary-fixed: #d5e3ff;
  --color-primary-fixed-dim: #adc8f5;
  --color-on-primary-fixed: #001c3b;
  --color-on-primary-fixed-variant: #2d486d;

  --color-secondary: #a0c9ff;
  --color-on-secondary: #05497d;
  --color-secondary-container: #124f84;
  --color-on-secondary-container: #d2e4ff;

  --color-tertiary: #71dd7a;
  --color-on-tertiary: #005319;
  --color-tertiary-container: #005319;
  --color-on-tertiary-container: #8dfa94;

  --color-error: #ffb4ab;
  --color-on-error: #690005;
  --color-error-container: #93000a;
  --color-on-error-container: #ffdad6;

  --color-background: #12141a;              /* dark app bg */
  --color-on-background: #e2e2e9;
  --color-surface: #12141a;
  --color-on-surface: #e2e2e9;
  --color-on-surface-variant: #c4c6cf;

  --color-surface-container-lowest: #0d0e13; /* darkest — modal/page base */
  --color-surface-container-low: #1a1c22;
  --color-surface-container: #1e2027;
  --color-surface-container-high: #282a31;
  --color-surface-container-highest: #33353c;

  --color-outline: #8e9099;
  --color-outline-variant: #43474e;

  --color-inverse-surface: #e2e2e9;
  --color-inverse-on-surface: #2d3037;
  --color-inverse-primary: #022448;
}
```

### Dark Mode Custom Color Overrides
```css
.dark {
  --brand-navy: #0f1f33;
  --brand-navy-light: #16233a;
  --gray-bg-alt: #16181d;
  --text-heading-dark: #f0f1f5;
  --text-body-gray: #a3a8b3;
  --text-muted-gray: #6c7280;
  --border-light: #2c2f37;
  --error-red: #ff6b6b;
  --success-green: #4ade80;
  --success-green-light: #16261c;
  --warning-amber: #fbbf24;
  --warning-orange: #fb923c;
}
```

## Dark Mode Component Adjustments

```css
.dark body { background: var(--color-background); color: var(--color-on-background); }

.dark .sidebar { background: #0d1420; border-right: 1px solid #1e2027; }
.dark .top-nav { background: var(--color-surface-container-lowest); border-bottom: 1px solid var(--color-outline-variant); }

.dark .card {
  background: var(--color-surface-container-lowest);
  border: 1px solid var(--color-outline-variant);
  box-shadow: 0 1px 3px rgba(0,0,0,0.4);
}

.dark .input, .dark .textarea, .dark .select {
  background: var(--color-surface-container);
  border-color: var(--color-outline-variant);
  color: var(--color-on-surface);
}
.dark .input::placeholder { color: var(--color-on-surface-variant); }

.dark .btn-primary { background: var(--color-primary); color: var(--color-on-primary); }
.dark .btn-secondary { border-color: var(--color-primary); color: var(--color-primary); }

.dark table thead { background: var(--color-surface-container); color: var(--color-on-surface-variant); }
.dark tbody tr { border-color: var(--color-outline-variant); }
.dark tbody tr:hover { background: var(--color-surface-container); }

.dark .modal { background: var(--color-surface-container-low); box-shadow: 0 10px 25px rgba(0,0,0,0.6); }
.dark .modal-overlay { background: rgba(0,0,0,0.7); }

.dark .badge-success { background: var(--color-tertiary-container); color: var(--color-on-tertiary-container); }
.dark .badge-warning { background: rgba(251,191,36,0.15); color: var(--warning-amber); }
.dark .badge-error   { background: var(--color-error-container); color: var(--color-on-error-container); }

.dark .chat-bubble-sent { background: var(--color-primary); color: var(--color-on-primary); }
.dark .chat-bubble-received {
  background: var(--color-surface-container-high);
  color: var(--color-on-surface);
  border: 1px solid var(--color-outline-variant);
}
.dark .chat-input-field { background: var(--color-surface-container); color: var(--color-on-surface); }

.dark .alert-error   { background: rgba(255,107,107,0.1); border-left-color: var(--error-red); color: var(--error-red); }
.dark .alert-info    { background: var(--brand-navy-light); color: var(--color-primary); }
.dark .alert-success { background: var(--success-green-light); color: var(--success-green); }

.dark img { filter: brightness(0.9) contrast(1.05); } /* soften bright photos in dark UI */
```

## Dark Mode Toggle Implementation
```html
<html class="light" data-theme="light">
<!-- toggled to -->
<html class="dark" data-theme="dark">
```
```css
:root { color-scheme: light; }
.dark { color-scheme: dark; }
```
Transition on theme switch:
```css
*, *::before, *::after {
  transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease;
}
```

---

**End of DESIGN_SYSTEM.md** — All values extracted directly from the Tailwind `theme.extend` configs and inline styles present across the 40+ Keystead screen exports; dark-mode tokens derived using Material 3 tonal-inversion mapping applied consistently to the same semantic roles.