import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

/** Ward-cut key silhouette, drawn as a single stroke. Signature motif for
 * the auth flow — literal "key" for Keystead, not a generic icon-in-a-box. */
function KeyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M60 50a30 30 0 1 1 30 30 29.7 29.7 0 0 1-14-3.5L64 88l-12-12 8-8-8-8 10-10-9-9 12-12 12 12A29.9 29.9 0 0 1 60 50Z"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{
          strokeDasharray: 340,
          strokeDashoffset: 0,
          animation: "draw-key 1.1s ease-out",
        }}
      />
      <circle cx="75" cy="50" r="7" stroke="var(--color-brass)" strokeWidth="2.5" />
      <path
        d="M105 50h95M170 50v14M186 50v10M200 50v14"
        stroke="var(--color-brass)"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{
          strokeDasharray: 200,
          strokeDashoffset: 0,
          animation: "draw-key 1.1s ease-out 0.15s backwards",
        }}
      />
    </svg>
  );
}

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    navigate(user.role === "tenant" ? "/portal" : "/dashboard", { replace: true });
  }, [user, navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch {
      setError("Incorrect email or password. Please try again.");
      setSubmitting(false);
      return;
    }
    setSubmitting(false);
  }

  return (
    <main className="flex min-h-screen w-full bg-surface-container-lowest">
      {/* Left: brand panel — deep ink, brass key motif, no blur blobs */}
      <div className="hidden lg:flex lg:w-[44%] bg-primary relative items-center overflow-hidden">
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
            Property Management
          </span>
          <KeyMark className="w-44 h-20 mb-10 motion-reduce:hidden" />
          <h1 className="text-[40px] leading-[1.08] font-bold text-white mb-5 tracking-tight">
            Every property.
            <br />
            One set of keys.
          </h1>
          <p className="text-body-md text-white/65 leading-relaxed max-w-sm">
            Log in to collect rent, track maintenance, and manage every unit from a single
            dashboard.
          </p>
        </div>
        <div className="absolute bottom-8 left-14 text-[12px] text-white/35 tracking-wide">
          Keystead Property Management © 2026
        </div>
      </div>

      {/* Right: form panel */}
      <div className="w-full lg:w-[56%] flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px]">
          <div className="mb-10 lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          <div className="mb-9">
            <h2 className="text-[26px] font-bold text-primary leading-tight mb-1.5 tracking-tight">
              Log in
            </h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Welcome back — enter your details to continue.
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 bg-error-container/30 border-l-2 border-error px-4 py-3 rounded-md mb-6">
              <AlertCircle className="text-error shrink-0 mt-0.5" size={16} />
              <span className="text-[13px] text-error font-medium leading-snug">
                {error}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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

            <div className="space-y-1.5">
              <div className="flex justify-between items-baseline">
                <label
                  htmlFor="password"
                  className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-secondary hover:text-primary transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-11 px-3.5 pr-11 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-surface-on-surface-variant hover:text-primary transition-colors rounded"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer select-none w-fit">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-brass"
              />
              <span className="text-[13px] text-surface-on-surface-variant">
                Remember me for 30 days
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 bg-primary text-on-primary font-semibold rounded-md hover:bg-primary-container active:scale-[0.99] transition-all text-[15px] disabled:opacity-60 mt-2"
            >
              {submitting ? "Logging in…" : "Log in"}
            </button>
          </form>

          <p className="mt-9 pt-6 border-t border-outline-variant text-center text-body-sm text-surface-on-surface-variant">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-semibold hover:text-brass transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
