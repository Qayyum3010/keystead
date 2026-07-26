// frontend/src/routes/publicRoutes.tsx
import { Route } from "react-router-dom";
import Login from "@/pages/Login";
import Landing from "@/pages/Landing";
import Signup from "@/pages/Signup";

// Placeholder page — kept inline for now, matching App.tsx's existing
// Placeholder pattern for /dashboard and /portal. Real screens for
// Signup/ForgotPassword/ResetPassword/VerifyEmail/AcceptInvite are Phase 7
// work; this subtask is scoped to just making each path resolve to
// *something* with no console errors, per the checklist's done-when.
function Placeholder({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
      <p>{label}</p>
    </div>
  );
}

/**
 * Returns the public + auth <Route> elements as a Fragment. Called as a
 * function (`{PublicRoutes()}`) inside the parent <Routes> in App.tsx,
 * rather than rendered as <PublicRoutes /> — react-router's
 * createRoutesFromChildren only recognizes literal <Route>/<React.Fragment>
 * children, not custom components, so this has to be invoked directly to
 * inline its returned <Route> elements into the parent's children array.
 */
export function PublicRoutes() {
  return (
    <>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<Placeholder label="Forgot Password" />} />
      <Route path="/reset-password" element={<Placeholder label="Reset Password" />} />
      <Route path="/verify-email" element={<Placeholder label="Verify Email" />} />
      <Route path="/accept-invite" element={<Placeholder label="Accept Invite" />} />
      {/* 5.1.4 additions */}
      <Route path="/listings/:id" element={<Placeholder label="Listing" />} />
      <Route path="/apply/:token" element={<Placeholder label="Apply" />} />
      <Route path="*" element={<Placeholder label="404 — Not Found" />} />
    </>
  );
}
