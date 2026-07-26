import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function NotFound() {
  const { user } = useAuth();
  const ctaTarget = user?.role === "tenant" ? "/portal" : user ? "/dashboard" : "/";
  const ctaLabel = user ? "Go to Dashboard" : "Go Home";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div className="w-full max-w-[480px] flex flex-col items-center text-center">
        <div className="h-28 md:h-40 w-full flex items-center justify-center mb-8 md:mb-12 animate-[float_6s_ease-in-out_infinite]">
          <svg
            className="w-auto h-full"
            fill="none"
            height="160"
            viewBox="0 0 200 160"
            width="200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M40 80L100 30L160 80V140H40V80Z"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
            <path
              d="M100 30V10"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <path
              d="M100 140H130M70 140H40"
              stroke="#E2E5EA"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <circle cx="100" cy="85" fill="white" r="32" />
            <path
              d="M92 78C92 73.5817 95.5817 70 100 70C104.418 70 108 73.5817 108 78C108 81 106 83 103 85C101.5 86 100 88 100 90"
              stroke="#022448"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
            <circle cx="100" cy="98" fill="#022448" r="2.5" />
            <path
              d="M150 40L170 60"
              stroke="#022448"
              strokeDasharray="4 6"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M30 110L50 130"
              stroke="#022448"
              strokeDasharray="4 6"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
        </div>

        <h1 className="text-[64px] leading-none tracking-[0.05em] font-bold text-primary mb-4">
          404
        </h1>
        <h2 className="text-[22px] font-bold text-on-surface mb-2">Page not found</h2>
        <p className="text-[15px] text-surface-on-surface-variant max-w-[360px] leading-relaxed mb-12">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to={ctaTarget}
          className="group relative flex items-center justify-center w-full max-w-[240px] h-12 bg-primary text-on-primary rounded-lg text-label-md font-semibold transition-all duration-200 hover:bg-primary-container active:scale-[0.98] shadow-sm"
        >
          <span>{ctaLabel}</span>
          <span
            className="ml-2 transition-transform group-hover:translate-x-1"
            aria-hidden
          >
            →
          </span>
        </Link>
      </div>

      <div className="absolute bottom-6 w-full text-center">
        <span className="text-headline-sm font-bold text-primary opacity-20 select-none">
          Keystead
        </span>
      </div>
    </main>
  );
}
