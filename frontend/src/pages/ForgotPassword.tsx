import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";
import { forgotPassword } from "@/lib/api/auth";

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
    <main className="min-h-screen w-full flex flex-col md:flex-row bg-surface">
      {/* Left: branding panel */}
      <section className="hidden md:flex md:w-[45%] bg-primary-container relative items-center justify-center p-12 text-center overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary-container opacity-10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary opacity-10 rounded-full blur-[120px]" />
        <div className="relative z-10 flex flex-col items-center max-w-sm">
          <div className="mb-8 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h2 className="text-headline-md text-white mb-2">Forgot your password?</h2>
          <p className="text-body-md text-on-primary-container/90">
            No worries, we'll help you reset it
          </p>
        </div>
      </section>

      {/* Right: form panel */}
      <section className="w-full md:w-[55%] bg-surface-container-lowest flex items-center justify-center px-4 md:px-6 py-12">
        <div className="w-full max-w-[440px] flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Link
              to="/login"
              className="group inline-flex items-center gap-1 text-surface-on-surface-variant text-label-md hover:text-primary transition-colors w-fit"
            >
              <ArrowLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to login
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
                <KeyRound className="text-white" size={20} />
              </div>
              <span className="text-headline-sm text-primary tracking-tight">
                Keystead
              </span>
            </div>
          </div>

          {!submitted ? (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-headline-md text-primary mb-2">
                  Reset your password
                </h1>
                <p className="text-body-sm text-surface-on-surface-variant max-w-[340px]">
                  Enter the email associated with your account and we'll send you a link
                  to reset your password
                </p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-label-md text-on-surface">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 px-4 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full bg-primary text-on-primary font-semibold rounded-lg shadow-sm hover:bg-primary-container active:scale-[0.98] transition-all disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-8">
              <div className="w-14 h-14 bg-tertiary-fixed rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-on-tertiary-fixed-variant" size={32} />
              </div>
              <div>
                <h2 className="text-headline-sm text-primary mb-2">Check your email</h2>
                <p className="text-body-sm text-surface-on-surface-variant max-w-[320px] mx-auto">
                  If an account exists for <span className="font-semibold">{email}</span>,
                  we've sent a password reset link. It may take a few minutes to arrive.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-center pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-1 text-primary text-label-md hover:underline"
            >
              <ArrowLeft size={18} />
              Back to log in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
