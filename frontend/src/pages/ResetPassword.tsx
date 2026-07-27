import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";
import { resetPassword } from "@/lib/api/auth";
import { ApiError } from "@/lib/apiClient";

function passwordStrength(pw: string): { filled: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { filled: 0, label: "", color: "" },
    { filled: 1, label: "Weak", color: "text-error" },
    { filled: 2, label: "Medium strength", color: "text-warning-amber" },
    { filled: 3, label: "Strong", color: "text-success" },
    { filled: 4, label: "Very strong", color: "text-success" },
  ];
  return levels[score];
}

function readAccessToken(): string | null {
  const hash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : window.location.hash;
  const hashParams = new URLSearchParams(hash);
  const fromHash = hashParams.get("access_token");
  if (fromHash) return fromHash;
  const queryParams = new URLSearchParams(window.location.search);
  return queryParams.get("access_token");
}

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

export default function ResetPassword() {
  const navigate = useNavigate();
  const accessToken = useMemo(() => readAccessToken(), []);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const strength = passwordStrength(newPassword);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!accessToken) return;
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword({ accessToken, newPassword });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to reset password");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full bg-surface-container-lowest">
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
            Almost There
          </span>
          <KeyMark className="w-44 h-20 mb-10 motion-reduce:hidden" />
          <h1 className="text-[36px] leading-[1.1] font-bold text-white mb-5 tracking-tight">
            Cut a fresh key.
          </h1>
          <p className="text-body-md text-white/65 leading-relaxed max-w-sm">
            Choose a new password below to get back into your account.
          </p>
        </div>
        <div className="absolute bottom-8 left-14 text-[12px] text-white/35 tracking-wide">
          Keystead Property Management © 2026
        </div>
      </section>

      {/* Right: form panel */}
      <section className="w-full md:w-[56%] flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px]">
          <div className="mb-8 md:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          {!accessToken ? (
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-14 h-14 rounded-full bg-error-container/40 flex items-center justify-center mb-6">
                <AlertCircle className="text-error" size={26} />
              </div>
              <h2 className="text-[22px] font-bold text-primary mb-2 tracking-tight">
                This link has expired
              </h2>
              <p className="text-body-sm text-surface-on-surface-variant max-w-[300px] mb-6">
                Password reset links are single-use and expire after a short time.
              </p>
              <Link
                to="/forgot-password"
                className="inline-flex h-11 items-center justify-center px-6 rounded-md bg-primary text-on-primary font-semibold text-[15px] hover:bg-primary-container transition-colors"
              >
                Request a new link
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-[26px] font-bold text-primary leading-tight mb-1.5 tracking-tight">
                Set a new password
              </h1>
              <p className="text-body-sm text-surface-on-surface-variant mb-7">
                Your new password must be at least 8 characters.
              </p>

              {error && (
                <div
                  className="flex items-start gap-2.5 bg-error-container/30 border-l-2 border-error px-4 py-3 rounded-md mb-5"
                  role="alert"
                >
                  <AlertCircle className="text-error shrink-0 mt-0.5" size={16} />
                  <span className="text-[13px] text-error font-medium leading-snug">
                    {error}
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="new_password"
                    className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="new_password"
                      type={showPassword ? "text" : "password"}
                      autoFocus
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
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
                  {newPassword && (
                    <div className="pt-1.5">
                      <div className="flex gap-1 mb-1">
                        {[0, 1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full ${i < strength.filled ? "bg-current" : "bg-surface-container"} ${strength.color}`}
                          />
                        ))}
                      </div>
                      <span className={`text-[12px] font-medium ${strength.color}`}>
                        {strength.label}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="confirm_password"
                    className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm_password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full h-11 px-3.5 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 bg-primary text-on-primary font-semibold rounded-md hover:bg-primary-container active:scale-[0.99] transition-all text-[15px] disabled:opacity-60 mt-1"
                >
                  {submitting ? "Resetting…" : "Reset password"}
                </button>
              </form>
            </>
          )}

          <div className="text-center mt-8">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-secondary hover:text-primary transition-colors"
            >
              <ArrowLeft size={15} />
              Back to login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
