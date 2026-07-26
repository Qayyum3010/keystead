import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Building2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { acceptInvite, ApiError } from "@/lib/api/auth";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/useToast";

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

      // Backend activates the account via Supabase Admin and returns tokens directly;
      // sync them into the frontend Supabase client so AuthContext picks up the session.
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
          err instanceof ApiError ? err.message : "Couldn't activate your account — try again.";
        setError(message);
        toast.error(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (status === "invalid") {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-surface p-4">
        <div className="w-full max-w-[400px] text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center">
              <Lock className="text-error" size={28} />
            </div>
          </div>
          <h1 className="text-headline-sm text-on-surface font-bold mb-2">
            This invite is no longer valid
          </h1>
          <p className="text-body-sm text-surface-on-surface-variant mb-6">
            The invite link has expired or was already used. Ask whoever invited you to
            send a new one, or log in if you've already activated your account.
          </p>
          <Link
            to="/login"
            className="inline-flex h-11 min-h-[44px] items-center justify-center px-6 rounded-lg bg-primary text-on-primary font-semibold text-label-md hover:bg-primary-container transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full">
      {/* Left Panel: brand identity — hidden below lg */}
      <section className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="z-10 text-center flex flex-col items-center px-8">
          <div className="mb-6 bg-white/10 p-8 rounded-full backdrop-blur-sm">
            <Building2 className="text-white" size={64} />
          </div>
          <h1 className="text-headline-md text-white mb-2">You're invited</h1>
          <p className="text-body-md text-white/80">
            Someone has invited you to Keystead
          </p>
        </div>
        <div className="absolute bottom-6 left-6 flex items-center gap-2">
          <ShieldCheck className="text-white/50" size={16} />
          <span className="text-label-sm text-white/50 uppercase tracking-widest">
            Secured by Keystead
          </span>
        </div>
      </section>

      {/* Right Panel: form */}
      <section className="w-full lg:w-1/2 bg-surface-container-lowest flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        <div className="w-full max-w-[400px] flex flex-col py-8">
          <div className="mb-8 flex justify-center lg:justify-start">
            <span className="text-headline-sm font-bold text-primary">Keystead</span>
          </div>

          <div className="bg-brand-navy-light rounded-lg p-4 mb-6 flex items-start gap-3">
            <div className="mt-0.5 bg-primary/10 p-1.5 rounded flex items-center justify-center shrink-0">
              <Building2 className="text-primary" size={18} />
            </div>
            <p className="text-body-sm text-on-surface leading-relaxed">
              You've been invited to join Keystead. Activate your account below to get
              started.
            </p>
          </div>

          <h2 className="text-headline-sm text-primary font-bold mb-6">
            Activate your account
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
                Email
              </label>
              <div className="relative">
                <input
                  className="w-full h-12 bg-surface-container border border-outline-variant text-surface-on-surface-variant rounded-lg px-4 cursor-not-allowed"
                  readOnly
                  type="email"
                  value={email}
                />
                <Lock
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant"
                  size={18}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                className="block text-[13px] font-semibold text-on-surface"
                htmlFor="password"
              >
                Create Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  className="w-full h-12 min-h-[44px] border border-outline-variant rounded-lg px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-body-md"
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
                  className="absolute right-4 top-1/2 -translate-y-1/2 min-h-[44px] flex items-center text-outline hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <p className="text-[12px] text-surface-on-surface-variant">
                At least 8 characters
              </p>
            </div>

            <div className="space-y-1">
              <label
                className="block text-[13px] font-semibold text-on-surface"
                htmlFor="confirm_password"
              >
                Confirm Password
              </label>
              <input
                id="confirm_password"
                className={`w-full h-12 min-h-[44px] border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-body-md ${
                  confirmPassword && !passwordsMatch
                    ? "border-error focus:border-error"
                    : "border-outline-variant focus:border-primary"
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

            <div className="pt-2">
              <button
                type="submit"
                disabled={!canSubmit || status === "success"}
                className={`w-full h-12 min-h-[44px] rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  status === "success"
                    ? "bg-success text-on-primary"
                    : canSubmit
                      ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.98]"
                      : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
                }`}
              >
                {status === "success" ? (
                  <>
                    <CheckCircle2 size={20} />
                    <span>Welcome to Keystead</span>
                  </>
                ) : isSubmitting ? (
                  <span>Activating…</span>
                ) : (
                  <>
                    <span>Activate Account</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </form>

          <footer className="mt-6">
            <p className="text-[12px] text-center text-surface-on-surface-variant leading-relaxed">
              By activating your account, you agree to Keystead's Terms of Service and
              Privacy Policy.
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
