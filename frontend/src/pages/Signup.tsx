import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KeyRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { z } from "zod";
import { signup, ApiError } from "@/lib/api/auth";

const signupSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must agree to the terms" }),
    }),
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
    <main className="flex min-h-screen w-full">
      {/* Left: branding panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary relative items-center justify-center overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container opacity-20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-container opacity-10 blur-[100px]" />
        <div className="relative z-10 w-full max-w-lg px-12 text-center flex flex-col items-center">
          <div className="mb-12 w-24 h-24 rounded-2xl bg-on-primary/10 flex items-center justify-center">
            <KeyRound className="text-on-primary" size={48} />
          </div>
          <h1 className="text-headline-md text-on-primary mb-4">
            Manage your properties with confidence
          </h1>
          <p className="text-body-md text-on-primary-container leading-relaxed">
            Join landlords who've simplified rent collection and maintenance tracking.
          </p>
        </div>
      </div>

      {/* Right: form panel */}
      <div className="w-full lg:w-[55%] bg-surface-container-lowest flex flex-col items-center justify-center px-4 md:px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <KeyRound className="text-primary" size={28} />
              <span className="text-headline-sm font-bold text-primary tracking-tight">
                Keystead
              </span>
            </div>
            <h2 className="text-[28px] font-bold text-primary leading-tight mb-1">
              Create your account
            </h2>
            <p className="text-body-sm text-surface-on-surface-variant">
              Start managing your properties in minutes.
            </p>
          </div>

          {formError && (
            <p
              className="mb-4 text-body-sm text-error flex items-center gap-1"
              role="alert"
            >
              <AlertCircle size={16} /> {formError}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="text-[13px] font-medium text-on-surface"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Whitfield"
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.fullName && (
                <p className="text-[12px] text-error mt-1">{fieldErrors.fullName}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[13px] font-medium text-on-surface">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className={`w-full h-11 px-4 rounded-lg border outline-none transition-all text-[15px] placeholder:text-outline ${
                  fieldErrors.email
                    ? "border-error focus:ring-2 focus:ring-error/20 bg-error-container/10"
                    : "border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                }`}
              />
              {fieldErrors.email && (
                <p className="text-[12px] text-error mt-1 flex items-center gap-1">
                  <AlertCircle size={14} /> {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="text-[13px] font-medium text-on-surface"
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
                  className="w-full h-11 px-4 pr-11 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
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
              {password && (
                <div className="pt-2">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i < strength.filled ? "bg-current" : "bg-surface-container"
                        } ${strength.color}`}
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
                className="text-[13px] font-medium text-on-surface"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-[15px] placeholder:text-outline"
              />
              {fieldErrors.confirmPassword && (
                <p className="text-[12px] text-error mt-1">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                id="terms"
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label
                htmlFor="terms"
                className="text-[13px] text-surface-on-surface-variant leading-tight"
              >
                I agree to the{" "}
                <a className="text-primary underline" href="#">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="text-primary underline" href="#">
                  Privacy Policy
                </a>
              </label>
            </div>
            {fieldErrors.terms && (
              <p className="text-[12px] text-error -mt-4">{fieldErrors.terms}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all text-[15px] shadow-sm disabled:opacity-60"
            >
              {submitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-body-sm text-surface-on-surface-variant">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
