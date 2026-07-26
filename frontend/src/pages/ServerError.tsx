import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function ServerError() {
  const { user } = useAuth();
  const dashboardTarget = user?.role === "tenant" ? "/portal" : user ? "/dashboard" : "/";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <main className="w-full max-w-[480px] flex flex-col items-center text-center gap-6">
        <div className="relative w-28 h-28 md:w-40 md:h-40 flex items-center justify-center">
          <div className="absolute inset-0 opacity-10 bg-primary rounded-full scale-110" />
          <div className="relative w-24 h-24 rounded-2xl bg-surface-container flex items-center justify-center">
            <span className="text-4xl" aria-hidden>
              ⚙️
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-bold leading-tight text-on-surface">
          Something went wrong
        </h1>
        <p className="text-[15px] text-surface-on-surface-variant leading-relaxed max-w-[360px] mx-auto">
          We're having trouble loading this page. Please try again in a moment.
        </p>

        <div className="flex flex-row items-center justify-center gap-4 w-full pt-2">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-2 bg-primary text-on-primary font-semibold px-6 h-12 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
          >
            <RefreshCw size={18} />
            <span>Try Again</span>
          </button>

          <Link
            to={dashboardTarget}
            className="flex items-center justify-center bg-surface-container-lowest text-primary border border-primary font-semibold px-6 h-12 rounded-lg hover:bg-surface-container-low active:scale-[0.98] transition-all"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>

      <footer className="mt-12 py-6 text-center w-full">
        <p className="text-surface-on-surface-variant text-label-sm">
          © 2026 Keystead Property Management. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
