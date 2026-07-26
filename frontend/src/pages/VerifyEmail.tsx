import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import { resendVerification, checkVerificationStatus, ApiError } from "@/lib/api/auth";

const COOLDOWN_SECONDS = 47;
const POLL_INTERVAL_MS = 5000;

export default function VerifyEmail() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS);
  const [isResending, setIsResending] = useState(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Countdown ticker
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  // Poll verification status; redirect to dashboard the moment it flips true
  useEffect(() => {
    async function poll() {
      try {
        const { emailVerified } = await checkVerificationStatus();
        if (emailVerified) {
          if (pollingRef.current) clearInterval(pollingRef.current);
          navigate("/dashboard", { replace: true });
        }
      } catch (err) {
        // Silent — a transient failure here shouldn't interrupt the user, just try again next tick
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
        err instanceof ApiError
          ? err.message
          : "Couldn't resend right now — try again shortly.";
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
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-4 bg-surface-container-lowest relative overflow-hidden">
      <header className="fixed top-0 left-0 right-0 h-16 md:h-20 px-4 md:px-6 flex items-center justify-center pointer-events-none">
        <span className="text-headline-sm md:text-headline-md text-primary font-bold opacity-20">
          Keystead
        </span>
      </header>

      <main className="w-full max-w-[440px] bg-surface-container-lowest shadow-[0_10px_25px_rgba(0,0,0,0.08)] rounded-xl p-6 sm:p-8 md:p-12 flex flex-col items-center text-center">
        <div className="w-14 h-14 md:w-[72px] md:h-[72px] bg-brand-navy-light rounded-full flex items-center justify-center mb-5 md:mb-6">
          <Mail className="text-primary" size={28} />
        </div>

        <h1 className="text-headline-sm md:text-headline-md text-primary mb-2">
          Verify your email
        </h1>
        <p className="text-body-sm text-surface-on-surface-variant mb-6 md:mb-8">
          We've sent a verification link to{" "}
          <span className="font-semibold text-on-surface break-all">
            {user?.email ?? "your email"}
          </span>
          . Click the link in that email to activate your account.
        </p>

        <div className="w-full space-y-5 md:space-y-6">
          <button
            onClick={handleResend}
            disabled={!canResend}
            className={`w-full h-11 min-h-[44px] rounded-lg text-label-md font-semibold transition-all duration-300 ${
              canResend
                ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.98] cursor-pointer"
                : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
            }`}
          >
            {isResending
              ? "Sending…"
              : canResend
                ? "Resend Email"
                : `Resend Email (${minutes}:${seconds < 10 ? "0" : ""}${seconds})`}
          </button>

          <div className="pt-1">
            <button
              onClick={handleLogout}
              className="min-h-[44px] px-2 text-[13px] text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-secondary-fixed/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[320px] h-[320px] md:w-[500px] md:h-[500px] bg-primary-fixed/30 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
