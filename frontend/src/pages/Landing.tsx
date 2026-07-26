import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, CreditCard, Wrench, Users, Menu, X } from "lucide-react";

const FEATURES = [
  {
    icon: Building2,
    title: "Properties & Units",
    body: "Organize every property and unit in one clean dashboard.",
  },
  {
    icon: CreditCard,
    title: "Rent Collection",
    body: "Accept online payments or record cash and check by hand.",
  },
  {
    icon: Wrench,
    title: "Maintenance Tracking",
    body: "Tenants submit requests with photos, you track every fix.",
  },
  {
    icon: Users,
    title: "Tenant Portal",
    body: "Give tenants self-service access to pay rent and get help.",
  },
];

const STEPS = [
  {
    n: 1,
    title: "Add your property",
    body: "Enter your property and unit details in a few clicks.",
  },
  {
    n: 2,
    title: "Invite your tenants",
    body: "Send an email invite so tenants can access their portal.",
  },
  {
    n: 3,
    title: "Get paid & manage",
    body: "Collect rent online and handle requests from one place.",
  },
];

export default function Landing() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="bg-surface text-on-surface">
      {/* Top nav */}
      <header className="sticky top-0 w-full bg-surface-container-lowest z-50 shadow-sm border-b border-outline-variant">
        <nav className="flex justify-between items-center h-16 md:h-20 px-4 md:px-6 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-4 md:gap-12">
            <Link to="/" className="flex items-center gap-2">
              <Building2 className="text-primary" size={24} />
              <span className="font-headline-sm font-bold text-primary">Keystead</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <a
                href="#features"
                className="text-body-md text-surface-on-surface-variant hover:text-primary transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-body-md text-surface-on-surface-variant hover:text-primary transition-colors"
              >
                How It Works
              </a>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="text-body-md text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="bg-primary text-on-primary px-6 py-2 rounded font-label-md hover:bg-primary-container transition-all active:scale-95 shadow-sm"
            >
              Get Started Free
            </Link>
          </div>

          <button
            className="md:hidden w-11 h-11 flex items-center justify-center"
            aria-label="Toggle menu"
            onClick={() => setNavOpen((o) => !o)}
          >
            {navOpen ? <X size={24} /> : <Menu size={24} />}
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
              How It Works
            </a>
            <Link
              to="/login"
              onClick={() => setNavOpen(false)}
              className="text-body-md text-surface-on-surface-variant"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              onClick={() => setNavOpen(false)}
              className="bg-primary text-on-primary text-center px-6 py-3 rounded font-label-md active:scale-95"
            >
              Get Started Free
            </Link>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="bg-surface-container-lowest pt-16 md:pt-[120px] pb-12 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 text-center flex flex-col items-center">
            <span className="inline-flex items-center px-6 py-1 rounded-full bg-brand-navy-light text-primary text-label-sm mb-6">
              Built for independent landlords
            </span>
            <h1 className="text-3xl md:text-[48px] md:leading-[56px] font-bold tracking-tight text-primary max-w-4xl mb-4">
              Property management, without the spreadsheets.
            </h1>
            <p className="text-body-lg text-surface-on-surface-variant max-w-2xl mb-8">
              Keystead helps landlords manage properties, collect rent, and handle
              maintenance requests — all in one simple dashboard.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4 w-full sm:w-auto">
              <Link
                to="/signup"
                className="bg-primary text-on-primary px-8 py-4 rounded-lg text-headline-sm font-bold hover:opacity-90 transition-all active:scale-[0.98] shadow-md w-full sm:w-auto text-center"
              >
                Get Started Free
              </Link>
              <Link
                to="/login"
                className="border-2 border-primary text-primary bg-transparent px-8 py-4 rounded-lg text-headline-sm font-bold hover:bg-surface-container-low transition-all w-full sm:w-auto text-center"
              >
                Log In
              </Link>
            </div>
            <p className="text-body-sm text-surface-on-surface-variant/70">
              No credit card required · Free to use.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="bg-[#F7F8FA] py-16 md:py-28" id="features">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">
            <h2 className="text-headline-lg text-primary text-center mb-12 md:mb-16">
              Everything you need to manage your properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-6">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-headline-sm text-primary mb-2">{title}</h3>
                  <p className="text-body-md text-surface-on-surface-variant">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-surface-container-lowest py-16 md:py-28" id="how-it-works">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">
            <h2 className="text-headline-lg text-primary text-center mb-12">
              Get started in minutes
            </h2>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
              <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-outline-variant -z-10 opacity-50" />
              {STEPS.map(({ n, title, body }) => (
                <div key={n} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-surface-container-low border-2 border-primary rounded-full flex items-center justify-center text-headline-lg text-primary mb-6 z-10">
                    {n}
                  </div>
                  <h3 className="text-headline-sm text-primary mb-2">{title}</h3>
                  <p className="text-body-md text-surface-on-surface-variant max-w-[280px]">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-container py-16 md:py-28">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-[48px] md:leading-[56px] font-bold text-on-primary mb-4">
              Ready to simplify your rental management?
            </h2>
            <p className="text-body-lg text-on-primary-container max-w-xl mx-auto mb-8">
              Join independent landlords who save time every month with Keystead.
            </p>
            <Link
              to="/signup"
              className="inline-block bg-on-primary text-primary px-8 py-4 rounded-lg text-headline-sm font-bold hover:opacity-90 transition-all active:scale-[0.98] shadow-md"
            >
              Get Started Free
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1E3A5F] text-white pt-12 pb-6">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-[#3B5A81] pb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={22} />
              <span className="font-headline-sm font-bold">Keystead</span>
            </div>
            <p className="text-[13px] text-[#B8C4D4] leading-relaxed max-w-[220px]">
              The most intuitive property management platform for independent landlords.
            </p>
          </div>
          <div>
            <h4 className="text-label-md text-[#B8C4D4] mb-4 uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  className="hover:text-secondary-fixed transition-colors"
                  href="#features"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  className="hover:text-secondary-fixed transition-colors"
                  href="#how-it-works"
                >
                  How It Works
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-label-md text-[#B8C4D4] mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <a className="hover:text-secondary-fixed transition-colors" href="#">
                  About
                </a>
              </li>
              <li>
                <a className="hover:text-secondary-fixed transition-colors" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-label-md text-[#B8C4D4] mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <a className="hover:text-secondary-fixed transition-colors" href="#">
                  Terms
                </a>
              </li>
              <li>
                <a className="hover:text-secondary-fixed transition-colors" href="#">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-[13px] text-[#B8C4D4]">
          <p>© 2026 Keystead. All rights reserved.</p>
          <div className="flex gap-4">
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
