import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const COOLDOWN_SECONDS = 47;

export default function VerifyEmail() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const canResend = secondsLeft <= 0;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface-container-lowest relative overflow-hidden">
      <header className="fixed top-0 left-0 right-0 h-20 px-6 flex items-center justify-center pointer-events-none">
        <span className="text-headline-md text-primary font-bold opacity-20">
          Keystead
        </span>
      </header>

      <main className="w-full max-w-[440px] bg-surface-container-lowest shadow-[0_10px_25px_rgba(0,0,0,0.08)] rounded-xl p-8 md:p-12 flex flex-col items-center text-center">
        <div className="w-[72px] h-[72px] bg-brand-navy-light rounded-full flex items-center justify-center mb-6">
          <Mail className="text-primary" size={32} />
        </div>

        <h1 className="text-headline-md text-primary mb-2">Verify your email</h1>
        <p className="text-body-sm text-surface-on-surface-variant mb-8">
          We've sent a verification link to{" "}
          <span className="font-semibold text-on-surface">
            {user?.email ?? "your email"}
          </span>
          . Click the link in that email to activate your account.
        </p>

        <div className="w-full space-y-6">
          <button
            disabled={!canResend}
            className={`w-full h-11 rounded-lg text-label-md font-semibold transition-all duration-300 ${
              canResend
                ? "bg-primary text-on-primary hover:bg-primary-container active:scale-[0.98] cursor-pointer"
                : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
            }`}
          >
            {canResend
              ? "Resend Email"
              : `Resend Email (${minutes}:${seconds < 10 ? "0" : ""}${seconds})`}
          </button>

          <div className="pt-1">
            <button
              onClick={handleLogout}
              className="text-[13px] text-surface-on-surface-variant hover:text-primary transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary-fixed/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-fixed/30 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
