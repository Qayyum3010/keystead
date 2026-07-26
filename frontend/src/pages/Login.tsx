import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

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
    <main className="flex min-h-screen w-full">
      {/* Left: branding panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary-container relative items-center justify-center overflow-hidden p-12 text-center">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col items-center max-w-md">
          <div className="mb-12 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h1 className="text-headline-md text-white mb-4">Welcome back</h1>
          <p className="text-body-md text-on-primary-container/90 leading-relaxed">
            Log in to manage your properties or pay your rent. Access all your real estate
            tools in one secure dashboard.
          </p>
        </div>
        <div className="absolute bottom-6 text-on-primary-container/50 text-label-sm">
          Keystead Property Management © 2026
        </div>
      </div>

      {/* Right: form panel */}
      <div className="w-full lg:w-[55%] bg-surface-container-lowest flex flex-col items-center justify-center px-4 md:px-6 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-2">
            <KeyRound className="text-primary" size={28} />
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-headline-md text-primary mb-1">Log in to Keystead</h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Enter your details to access your account
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-error-container/40 border-l-[3px] border-error p-4 rounded-lg mb-6">
              <AlertCircle className="text-error shrink-0" size={20} />
              <span className="text-body-sm text-error font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[13px] font-medium text-on-surface">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-12 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="password"
                  className="text-[13px] font-medium text-on-surface"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-primary underline hover:text-primary-container transition-colors"
                >
                  Forgot password?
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
                  className="w-full h-12 px-4 pr-11 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-surface-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label
                htmlFor="remember"
                className="text-[13px] text-surface-on-surface-variant"
              >
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 bg-primary text-on-primary font-bold rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all shadow-sm disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="mt-8 pt-6 border-t border-outline-variant text-center text-body-sm text-surface-on-surface-variant">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-bold underline hover:text-primary-container"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
