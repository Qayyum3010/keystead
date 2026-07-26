import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";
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
  // Supabase's recovery redirect appends #access_token=...&type=recovery
  const hash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : window.location.hash;
  const hashParams = new URLSearchParams(hash);
  const fromHash = hashParams.get("access_token");
  if (fromHash) return fromHash;
  // Fallback: some links use a query param instead of a hash
  const queryParams = new URLSearchParams(window.location.search);
  return queryParams.get("access_token");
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
    <main className="flex min-h-screen w-full overflow-hidden bg-surface">
      {/* Left: branding panel */}
      <section className="hidden md:flex md:w-[45%] bg-primary-container relative flex-col items-center justify-center p-12 text-center overflow-hidden">
        <div className="relative z-10 flex flex-col items-center max-w-md">
          <div className="mb-8 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-white" size={48} />
          </div>
          <h1 className="text-headline-md text-white mb-2">Almost there</h1>
          <p className="text-body-md text-on-primary-container/80">
            Choose a new password for your account
          </p>
        </div>
        <div className="absolute bottom-8 text-on-primary-container/40 text-label-sm uppercase tracking-widest">
          Professional Property Management
        </div>
      </section>

      {/* Right: form panel */}
      <section className="w-full md:w-[55%] bg-surface flex items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-[400px] flex flex-col gap-8">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <KeyRound className="text-white" size={24} />
              </div>
              <span className="text-headline-md text-primary tracking-tight">
                Keystead
              </span>
            </div>
            {accessToken && (
              <div>
                <h2 className="text-headline-md text-primary-container">
                  Set a new password
                </h2>
                <p className="text-body-sm text-outline mt-1">
                  Your new password must be at least 8 characters
                </p>
              </div>
            )}
          </div>

          {!accessToken ? (
            <div className="bg-error-container/40 border border-error rounded-lg p-4 flex items-start gap-2">
              <AlertCircle className="text-error shrink-0" size={20} />
              <div className="text-body-sm text-error">
                This link has expired or is invalid.
                <Link
                  to="/forgot-password"
                  className="block md:inline-block font-semibold underline ml-0 md:ml-1"
                >
                  Request new link
                </Link>
              </div>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-error-container/40 border border-error rounded-lg p-3 flex items-center gap-2">
                  <AlertCircle className="text-error shrink-0" size={18} />
                  <span className="text-body-sm text-error">{error}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="new_password"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="new_password"
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full h-11 px-4 pr-11 border border-outline-variant rounded-lg bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {newPassword && (
                    <div className="flex flex-col gap-1 mt-1">
                      <div className="flex gap-1">
                        {[0, 1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full ${
                              i < strength.filled ? "bg-current" : "bg-surface-container"
                            } ${strength.color}`}
                          />
                        ))}
                      </div>
                      <span className={`text-label-sm ${strength.color}`}>
                        {strength.label}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="confirm_password"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm_password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full h-11 px-4 border border-outline-variant rounded-lg bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-primary-container text-white font-bold rounded-lg hover:bg-primary transition-all shadow-sm active:scale-[0.98] mt-2 disabled:opacity-60"
                >
                  {submitting ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}

          <div className="text-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-1 text-secondary text-label-md hover:text-primary transition-colors"
            >
              <ArrowLeft size={18} />
              Back to login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
