import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import { resendVerification, checkVerificationStatus, ApiError } from "@/lib/api/auth";

const COOLDOWN_SECONDS = 47;
const POLL_INTERVAL_MS = 5000;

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
        style={{ strokeDasharray: 200, animation: "draw-key 1.1s ease-out 0.15s backwards" }}
      />
    </svg>
  );
}

export default function VerifyEmail() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS);
  const [isResending, setIsResending] = useState(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  useEffect(() => {
    async function poll() {
      try {
        const { emailVerified } = await checkVerificationStatus();
        if (emailVerified) {
          if (pollingRef.current) clearInterval(pollingRef.current);
          navigate("/dashboard", { replace: true });
        }
      } catch (err) {
        console.error("Verification status poll failed:", err);
      }
    }
    poll();
    pollingRef.current = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [navigate]);

  async function handleResend() {
    if (isResending) return;
    setIsResending(true);
    try {
      const result = await resendVerification();
      if (result.alreadyVerified) {
        navigate("/dashboard", { replace: true });
        return;
      }
      toast.success("Verification email resent.");
      setSecondsLeft(COOLDOWN_SECONDS);
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Couldn't resend right now — try again shortly.";
      toast.error(message);
    } finally {
      setIsResending(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const canResend = secondsLeft <= 0 && !isResending;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-primary relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "100% 64px",
        }}
      />

      <main className="relative z-10 w-full max-w-[420px] bg-surface-container-lowest rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] p-8 sm:p-10 flex flex-col items-center text-center">
        <KeyMark className="w-32 h-16 mb-6 motion-reduce:hidden" />

        <div className="w-12 h-12 rounded-full bg-brass-light flex items-center justify-center mb-5">
          <Mail className="text-brass" size={22} />
        </div>

        <h1 className="text-[24px] font-bold text-primary tracking-tight mb-2">
          Verify your email
        </h1>
        <p className="text-body-sm text-surface-on-surface-variant mb-8 leading-relaxed">
          We sent a verification link to{" "}
          <span className="font-semibold text-on-surface break-all">
            {user?.email ?? "your email"}
          </span>
          . Click the link to activate your account.
        </p>

        <div className="w-full space-y-4">
          <button
            onClick={handleResend}
            disabled={!canResend}
            className={`w-full h-11 min-h-[44px] rounded-md text-[15px] font-semibold transition-all duration-300 ${
              canResend
                ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.99] cursor-pointer"
                : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
            }`}
          >
            {isResending
              ? "Sending…"
              : canResend
              ? "Resend email"
              : `Resend email (${minutes}:${seconds < 10 ? "0" : ""}${seconds})`}
          </button>

          <button
            onClick={handleLogout}
            className="min-h-[44px] text-[13px] font-medium text-surface-on-surface-variant hover:text-primary transition-colors"
          >
            Log out
          </button>
        </div>
      </main>
    </div>
  );
}