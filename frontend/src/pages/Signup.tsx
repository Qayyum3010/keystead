import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertCircle, Check } from "lucide-react";
import { z } from "zod";
import { signup, ApiError } from "@/lib/api/auth";

const signupSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    terms: z.literal(true, { message: "You must agree to the terms" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FieldErrors = Partial<
  Record<"fullName" | "email" | "password" | "confirmPassword" | "terms", string>
>;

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

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const strength = passwordStrength(password);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const result = signupSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
      terms,
    });
    if (!result.success) {
      const errors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      await signup({ email, password, fullName });
      navigate("/verify-email", { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 400 && /already|exists|registered/i.test(err.message)) {
          setFieldErrors((prev) => ({
            ...prev,
            email: "An account with this email already exists",
          }));
        } else {
          setFormError(err.message);
        }
      } else {
        setFormError("Signup failed, please try again");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full bg-surface-container-lowest">
      {/* Left: brand panel */}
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
            Get Started
          </span>
          <KeyMark className="w-44 h-20 mb-10 motion-reduce:hidden" />
          <h1 className="text-[40px] leading-[1.08] font-bold text-white mb-5 tracking-tight">
            Manage every property with confidence.
          </h1>
          <ul className="space-y-3">
            {[
              "Automated rent collection",
              "Maintenance tracking, start to finish",
              "Every lease and tenant in one place",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-white/70 text-body-sm"
              >
                <Check size={15} className="text-brass shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute bottom-8 left-14 text-[12px] text-white/35 tracking-wide">
          Keystead Property Management © 2026
        </div>
      </div>

      {/* Right: form panel */}
      <div className="w-full lg:w-[56%] flex flex-col items-center justify-center px-6 py-10 overflow-y-auto">
        <div className="w-full max-w-[380px]">
          <div className="mb-8 lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-brass font-bold text-[13px]">K</span>
            </div>
            <span className="text-headline-sm font-bold text-primary tracking-tight">
              Keystead
            </span>
          </div>

          <div className="mb-7">
            <h2 className="text-[26px] font-bold text-primary leading-tight mb-1.5 tracking-tight">
              Create your account
            </h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Start managing your properties in minutes.
            </p>
          </div>

          {formError && (
            <div
              className="flex items-start gap-2.5 bg-error-container/30 border-l-2 border-error px-4 py-3 rounded-md mb-5"
              role="alert"
            >
              <AlertCircle className="text-error shrink-0 mt-0.5" size={16} />
              <span className="text-[13px] text-error font-medium leading-snug">
                {formError}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                autoFocus
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Whitfield"
                className="w-full h-11 px-3.5 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.fullName && (
                <p className="text-[12px] text-error mt-1">{fieldErrors.fullName}</p>
              )}
            </div>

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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className={`w-full h-11 px-3.5 rounded-md border outline-none transition-all text-[15px] placeholder:text-outline bg-white ${
                  fieldErrors.email
                    ? "border-error focus:ring-[3px] focus:ring-error/15"
                    : "border-outline-variant focus:border-brass focus:ring-[3px] focus:ring-brass-light"
                }`}
              />
              {fieldErrors.email && (
                <p className="text-[12px] text-error mt-1 flex items-center gap-1">
                  <AlertCircle size={13} /> {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-3.5 pr-11 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px] placeholder:text-outline"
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
              {password && (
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
              {fieldErrors.password && (
                <p className="text-[12px] text-error mt-1">{fieldErrors.password}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="confirmPassword"
                className="text-[12px] font-semibold text-on-surface tracking-wide uppercase"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 rounded-md border border-outline-variant bg-white focus:border-brass focus:ring-[3px] focus:ring-brass-light outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.confirmPassword && (
                <p className="text-[12px] text-error mt-1">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
              <input
                id="terms"
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-outline-variant text-primary focus:ring-brass"
              />
              <span className="text-[13px] text-surface-on-surface-variant leading-snug">
                I agree to the{" "}
                <a
                  className="text-primary underline decoration-brass/50 underline-offset-2"
                  href="#"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  className="text-primary underline decoration-brass/50 underline-offset-2"
                  href="#"
                >
                  Privacy Policy
                </a>
              </span>
            </label>
            {fieldErrors.terms && (
              <p className="text-[12px] text-error -mt-3">{fieldErrors.terms}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 bg-primary text-on-primary font-semibold rounded-md hover:bg-primary-container active:scale-[0.99] transition-all text-[15px] disabled:opacity-60 mt-1"
            >
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-7 text-center text-body-sm text-surface-on-surface-variant">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:text-brass transition-colors"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
