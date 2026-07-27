import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  CreditCard,
  Wrench,
  Users,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: CreditCard,
    title: "Rent, on autopilot",
    body: "Tenants pay online, you get paid on schedule. Cash and check still reconcile automatically.",
  },
  {
    icon: Wrench,
    title: "Maintenance, tracked",
    body: 'Requests arrive with photos and a status tenants can follow — no more "any update?" texts.',
  },
  {
    icon: Building2,
    title: "Every unit, one view",
    body: "Vacancies, leases, and rent rolls for every property, without a spreadsheet in sight.",
  },
  {
    icon: Users,
    title: "Team, without chaos",
    body: "Bring on a property manager and hand off exactly the properties they need — nothing more.",
  },
];

const KEYRING_STEPS = [
  {
    n: "01",
    title: "Add a property",
    body: "Enter the address and first unit — takes under two minutes.",
  },
  {
    n: "02",
    title: "Invite your tenants",
    body: "They get an email, set a password, and land in their own portal.",
  },
  {
    n: "03",
    title: "Get paid",
    body: "Rent shows up on schedule. You watch the ledger, not your inbox.",
  },
];

function KeyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M60 50a30 30 0 1 1 30 30 29.7 29.7 0 0 1-14-3.5L64 88l-12-12 8-8-8-8 10-10-9-9 12-12 12 12A29.9 29.9 0 0 1 60 50Z"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="75" cy="50" r="7" stroke="var(--color-brass)" strokeWidth="2.5" />
      <path
        d="M105 50h95M170 50v14M186 50v10M200 50v14"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Oversized, mostly-off-canvas key silhouette used as hero background texture. */
function HeroKeyBackdrop() {
  return (
    <svg
      viewBox="0 0 900 500"
      fill="none"
      className="absolute -right-[280px] top-1/2 -translate-y-1/2 w-[900px] h-[500px] opacity-[0.08] pointer-events-none hidden lg:block"
      aria-hidden="true"
    >
      <path
        d="M240 250a150 150 0 1 1 150 150 148 148 0 0 1-70-17.5L280 500l-60-60 40-40-40-40 50-50-45-45 60-60 60 60A149 149 0 0 1 240 250Z"
        stroke="white"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="315" cy="250" r="35" stroke="white" strokeWidth="6" />
      <path
        d="M465 250h420M770 250v70M830 250v50M885 250v70"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Signature "how it works" motif — a literal keyring with three numbered tags,
 * since onboarding genuinely is an ordered sequence (like adding keys in order). */
function Keyring() {
  return (
    <div className="relative mx-auto max-w-4xl">
      <svg
        viewBox="0 0 900 90"
        className="w-full h-auto hidden md:block"
        aria-hidden="true"
      >
        <circle
          cx="450"
          cy="20"
          r="16"
          stroke="var(--color-brass)"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M150 22h284M466 22h284"
          stroke="var(--color-outline-variant)"
          strokeWidth="2"
          strokeDasharray="2 6"
        />
      </svg>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 md:-mt-2">
        {KEYRING_STEPS.map((step) => (
          <div key={step.n} className="flex flex-col items-center text-center">
            <div className="relative mb-5">
              <div className="w-16 h-16 rounded-full border-2 border-brass bg-surface-container-lowest flex items-center justify-center text-brass font-bold text-[15px] tracking-wide shadow-[0_2px_8px_rgba(184,147,91,0.25)]">
                {step.n}
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-brass" />
            </div>
            <h3 className="text-[18px] font-bold text-primary mb-1.5 tracking-tight">
              {step.title}
            </h3>
            <p className="text-body-sm text-surface-on-surface-variant max-w-[260px]">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="bg-surface-container-lowest text-on-surface">
      {/* Top nav */}
      <header className="sticky top-0 w-full bg-surface-container-lowest/90 backdrop-blur-sm z-50 border-b border-outline-variant">
        <nav className="flex justify-between items-center h-16 md:h-18 px-4 md:px-8 max-w-[1280px] mx-auto">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="font-bold text-primary tracking-tight text-[17px]">
              Keystead
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-[14px] font-medium text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-[14px] font-medium text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              How it works
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-[14px] font-medium text-surface-on-surface-variant hover:text-primary transition-colors px-3 py-2"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="bg-primary text-on-primary px-5 py-2.5 rounded-md text-[14px] font-semibold hover:bg-primary-container transition-all active:scale-[0.98]"
            >
              Get started free
            </Link>
          </div>

          <button
            className="md:hidden w-11 h-11 flex items-center justify-center"
            aria-label="Toggle menu"
            onClick={() => setNavOpen((o) => !o)}
          >
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {navOpen && (
          <div className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-4 flex flex-col gap-4">
            <a
              href="#features"
              onClick={() => setNavOpen(false)}
              className="text-body-md text-surface-on-surface-variant"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setNavOpen(false)}
              className="text-body-md text-surface-on-surface-variant"
            >
              How it works
            </a>
            <Link
              to="/login"
              onClick={() => setNavOpen(false)}
              className="text-body-md text-surface-on-surface-variant"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              onClick={() => setNavOpen(false)}
              className="bg-primary text-on-primary text-center px-6 py-3 rounded-md font-semibold active:scale-95"
            >
              Get started free
            </Link>
          </div>
        )}
      </header>

      <main>
        {/* Hero — dark, key motif as texture, not a decorative gradient blob */}
        <section className="relative bg-primary overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "100% 56px",
            }}
          />
          <HeroKeyBackdrop />

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 pt-20 md:pt-32 pb-24 md:pb-36">
            <div className="max-w-2xl">
              <span className="inline-block text-[12px] font-semibold tracking-[0.2em] uppercase text-brass mb-6">
                Built for independent landlords
              </span>
              <h1 className="text-[38px] leading-[1.1] md:text-[58px] md:leading-[1.05] font-bold tracking-tight text-white mb-6">
                Property management,
                <br />
                without the spreadsheet.
              </h1>
              <p className="text-[17px] md:text-[19px] text-white/65 leading-relaxed mb-9 max-w-lg">
                Keystead handles rent collection, maintenance requests, and every unit you
                own — so your evenings go back to being yours.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  to="/signup"
                  className="group inline-flex items-center gap-2 bg-brass text-primary px-7 py-3.5 rounded-md text-[15px] font-bold hover:bg-brass/90 transition-all active:scale-[0.98] w-full sm:w-auto justify-center"
                >
                  Get started free
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
                <Link
                  to="/login"
                  className="text-white/80 hover:text-white text-[15px] font-medium px-2 py-3.5 transition-colors"
                >
                  Log in →
                </Link>
              </div>
              <p className="text-[13px] text-white/35 mt-8">
                No credit card required · Free to use
              </p>
            </div>
          </div>
        </section>

        {/* Features — asymmetric, one dark anchor tile instead of 4 identical cards */}
        <section className="py-20 md:py-28" id="features">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-xl mb-12 md:mb-16">
              <span className="text-[12px] font-semibold tracking-[0.2em] uppercase text-brass mb-3 block">
                What's inside
              </span>
              <h2 className="text-[28px] md:text-[36px] font-bold text-primary tracking-tight leading-tight">
                Four jobs. One dashboard.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Anchor tile */}
              <div className="md:row-span-2 bg-primary rounded-xl p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden">
                <KeyMark className="absolute -right-6 -bottom-4 w-40 h-20 opacity-20" />
                <span className="text-[12px] font-semibold tracking-[0.2em] uppercase text-brass relative z-10">
                  Why landlords switch
                </span>
                <div className="relative z-10">
                  <p className="text-[44px] font-bold text-white leading-none mb-2">
                    3–5 hrs
                  </p>
                  <p className="text-body-sm text-white/60 leading-relaxed max-w-[220px]">
                    saved per month by landlords who stop chasing rent by text and start
                    tracking it in one ledger.
                  </p>
                </div>
              </div>

              {FEATURES.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:border-brass/40 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all"
                >
                  <Icon className="text-primary mb-4" size={22} strokeWidth={1.75} />
                  <h3 className="text-[16px] font-bold text-primary mb-1.5 tracking-tight">
                    {title}
                  </h3>
                  <p className="text-[14px] text-surface-on-surface-variant leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — the keyring */}
        <section className="py-20 md:py-28 bg-surface-container-low" id="how-it-works">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="text-center max-w-lg mx-auto mb-16">
              <span className="text-[12px] font-semibold tracking-[0.2em] uppercase text-brass mb-3 block">
                Three keys, in order
              </span>
              <h2 className="text-[28px] md:text-[36px] font-bold text-primary tracking-tight leading-tight">
                Get started in minutes
              </h2>
            </div>
            <Keyring />
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "100% 56px",
            }}
          />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 text-center">
            <h2 className="text-[28px] md:text-[42px] font-bold text-white tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
              Your properties are waiting for their keystead.
            </h2>
            <p className="text-body-lg text-white/60 max-w-lg mx-auto mb-9">
              Set up your first property in under five minutes — no credit card, no sales
              call.
            </p>
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 bg-brass text-primary px-8 py-4 rounded-md text-[15px] font-bold hover:bg-brass/90 transition-all active:scale-[0.98]"
            >
              Get started free
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-16 pb-8 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded bg-white/10 flex items-center justify-center">
                <span className="text-brass font-bold text-[12px]">K</span>
              </div>
              <span className="font-bold tracking-tight">Keystead</span>
            </div>
            <p className="text-[13px] text-white/45 leading-relaxed max-w-[220px]">
              Property management built for landlords who'd rather not think about
              spreadsheets.
            </p>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold text-white/40 mb-4 uppercase tracking-[0.15em]">
              Product
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#features"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#how-it-works"
                >
                  How it works
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold text-white/40 mb-4 uppercase tracking-[0.15em]">
              Company
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold text-white/40 mb-4 uppercase tracking-[0.15em]">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  className="text-[14px] text-white/70 hover:text-brass transition-colors"
                  href="#"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-[13px] text-white/35">
          <p>© 2026 Keystead. All rights reserved.</p>
          <div className="flex gap-5">
            <a className="hover:text-white transition-colors" href="#">
              Twitter
            </a>
            <a className="hover:text-white transition-colors" href="#">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
