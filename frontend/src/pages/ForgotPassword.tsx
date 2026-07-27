import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { forgotPassword } from "@/lib/api/auth";

function KeyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M60 50a30 30 0 1 1 30 30 29.7 29.7 0 0 1-14-3.5L64 88l-12-12 8-8-8-8 10-10-9-9 12-12 12 12A29.9 29.9 0 0 1 60 50Z"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ strokeDasharray: 340, animation: "draw-key 1.1s ease-out" }}
      />
      <circle cx="75" cy="50" r="7" stroke="var(--color-brass)" strokeWidth="2.5" />
      <path
        d="M105 50h95M170 50v14M186 50v10M200 50v14"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{
          strokeDasharray: 200,
          animation: "draw-key 1.1s ease-out 0.15s backwards",
        }}
      />
    </svg>
  );
}

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await forgotPassword({ email });
    } catch {
      // Backend intentionally returns 200 regardless (no email enumeration),
      // so any network-level failure still shows the same confirmation state.
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row bg-surface-container-lowest">
      {/* Left: brand panel */}
      <section className="hidden md:flex md:w-[44%] bg-primary relative items-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "100% 64px",
          }}
        />
        <div className="relative z-10 px-14 max-w-lg">
          <span className="text-[12px] font-semibold tracking-[0.2em] uppercase text-brass mb-8 block">
            Account Recovery
          </span>
          <KeyMark className="w-44 h-20 mb-10 motion-reduce:hidden" />
          <h1 className="text-[36px] leading-[1.1] font-bold text-white mb-5 tracking-tight">
            Lost your key?
            <br />
            We'll cut a new one.
          </h1>
          <p className="text-body-md text-white/65 leading-relaxed max-w-sm">
            Tell us the email on your account and we'll send a secure link to set a new
            password.
          </p>
        </div>
        <div className="absolute bottom-8 left-14 text-[12px] text-white/35 tracking-wide">
          Keystead Property Management © 2026
        </div>
      </section>

      {/* Right: form panel */}
      <section className="w-full md:w-[56%] flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px]">
          <Link
            to="/login"
            className="group inline-flex items-center gap-1.5 text-surface-on-surface-variant text-[13px] font-medium hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            Back to login
          </Link>

          <div className="mb-8 md:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          {!submitted ? (
            <>
              <h1 className="text-[26px] font-bold text-primary leading-tight mb-1.5 tracking-tight">
                Reset your password
              </h1>
              <p className="text-body-sm text-surface-on-surface-variant mb-8 max-w-[340px]">
                Enter the email associated with your account and we'll send you a link to
                reset your password.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 bg-primary text-on-primary font-semibold rounded-md hover:bg-primary-container active:scale-[0.99] transition-all text-[15px] disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Send reset link"}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-14 h-14 rounded-full bg-brass-light flex items-center justify-center mb-6">
                <Mail className="text-brass" size={26} />
              </div>
              <h2 className="text-[22px] font-bold text-primary mb-2 tracking-tight">
                Check your email
              </h2>
              <p className="text-body-sm text-surface-on-surface-variant max-w-[300px]">
                If an account exists for{" "}
                <span className="font-semibold text-on-surface">{email}</span>, we've sent
                a password reset link. It may take a few minutes to arrive.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
