import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Eye, EyeOff, Lock, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { acceptInvite, ApiError } from "@/lib/api/auth";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/useToast";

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

export default function AcceptInvite() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const navigate = useNavigate();
  const toast = useToast();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "invalid">("idle");
  const [error, setError] = useState<string | null>(null);

  const passwordsMatch = password.length > 0 && password === confirmPassword;
  const canSubmit = email && password.length >= 8 && passwordsMatch && !isSubmitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    setError(null);
    try {
      const result = await acceptInvite({ email, password });
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: result.accessToken,
        refresh_token: result.refreshToken,
      });
      if (sessionError) throw sessionError;

      setStatus("success");
      setTimeout(() => navigate("/dashboard", { replace: true }), 900);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setStatus("invalid");
      } else {
        const message =
          err instanceof ApiError
            ? err.message
            : "Couldn't activate your account — try again.";
        setError(message);
        toast.error(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (status === "invalid") {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-surface-container-lowest p-4">
        <div className="w-full max-w-[380px] text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-14 h-14 rounded-full bg-error-container/40 flex items-center justify-center">
              <Lock className="text-error" size={24} />
            </div>
          </div>
          <h1 className="text-[22px] font-bold text-primary tracking-tight mb-2">
            This invite is no longer valid
          </h1>
          <p className="text-body-sm text-surface-on-surface-variant mb-7">
            The invite link has expired or was already used. Ask whoever invited you to
            send a new one, or log in if you've already activated your account.
          </p>
          <Link
            to="/login"
            className="inline-flex h-11 items-center justify-center px-6 rounded-md bg-primary text-on-primary font-semibold text-[15px] hover:bg-primary-container transition-colors"
          >
            Go to login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full">
      {/* Left: brand panel */}
      <section className="hidden lg:flex lg:w-[44%] bg-primary relative items-center overflow-hidden">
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
            You're Invited
          </span>
          <KeyMark className="w-44 h-20 mb-10 motion-reduce:hidden" />
          <h1 className="text-[40px] leading-[1.08] font-bold text-white mb-5 tracking-tight">
            Someone handed you the keys.
          </h1>
          <p className="text-body-md text-white/65 leading-relaxed max-w-sm">
            Activate your account to get access to the properties and units you've been
            added to.
          </p>
        </div>
        <div className="absolute bottom-8 left-14 flex items-center gap-2">
          <ShieldCheck className="text-white/40" size={15} />
          <span className="text-[11px] text-white/40 uppercase tracking-widest">
            Secured by Keystead
          </span>
        </div>
      </section>

      {/* Right: form panel */}
      <section className="w-full lg:w-[56%] bg-surface-container-lowest flex flex-col items-center justify-center px-6 py-10 overflow-y-auto">
        <div className="w-full max-w-[380px]">
          <div className="mb-8 flex justify-center lg:justify-start lg:hidden">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center mr-2">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          <h2 className="text-[26px] font-bold text-primary leading-tight mb-1.5 tracking-tight">
            Activate your account
          </h2>
          <p className="text-body-sm text-surface-on-surface-variant mb-7">
            Set a password to finish setting up your account.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-on-surface tracking-wide uppercase">
                Email
              </label>
              <div className="relative">
                <input
                  className="w-full h-11 bg-surface-container border border-outline-variant text-surface-on-surface-variant rounded-md px-3.5 cursor-not-allowed text-[15px]"
                  readOnly
                  type="email"
                  value={email}
                />
                <Lock
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline-variant"
                  size={16}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                htmlFor="password"
              >
                Create Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  className="w-full h-11 border border-outline-variant bg-white rounded-md px-3.5 pr-11 focus:ring-[3px] focus:ring-brass-light focus:border-brass transition-all outline-none text-[15px]"
                  placeholder="Choose a password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-outline hover:text-primary transition-colors rounded"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              <p className="text-[12px] text-surface-on-surface-variant">
                At least 8 characters
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                htmlFor="confirm_password"
              >
                Confirm Password
              </label>
              <input
                id="confirm_password"
                className={`w-full h-11 bg-white border rounded-md px-3.5 focus:ring-[3px] transition-all outline-none text-[15px] ${
                  confirmPassword && !passwordsMatch
                    ? "border-error focus:border-error focus:ring-error/15"
                    : "border-outline-variant focus:border-brass focus:ring-brass-light"
                }`}
                placeholder="Re-enter your password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-[12px] text-error">Passwords don't match</p>
              )}
            </div>

            {error && <p className="text-[13px] text-error">{error}</p>}

            <button
              type="submit"
              disabled={!canSubmit || status === "success"}
              className={`w-full h-11 rounded-md font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-[15px] mt-2 ${
                status === "success"
                  ? "bg-success text-on-primary"
                  : canSubmit
                    ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.99]"
                    : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
              }`}
            >
              {status === "success" ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Welcome to Keystead</span>
                </>
              ) : isSubmitting ? (
                <span>Activating…</span>
              ) : (
                <>
                  <span>Activate account</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-[12px] text-center text-surface-on-surface-variant leading-relaxed">
            By activating your account, you agree to Keystead's Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
}
