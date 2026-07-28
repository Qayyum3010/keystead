// frontend/src/routes/publicRoutes.tsx
import { Route } from "react-router-dom";
import Login from "@/pages/Login";
import Landing from "@/pages/Landing";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import VerifyEmail from "@/pages/VerifyEmail";
import AcceptInvite from "@/pages/AcceptInvite";
import PublicListing from "@/pages/PublicListing";
import RentalApplication from "@/pages/RentalApplication";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
      <p>{label}</p>
    </div>
  );
}

export function PublicRoutes() {
  return (
    <>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/accept-invite" element={<AcceptInvite />} />
      <Route path="/listings/:id" element={<PublicListing />} />
      <Route path="/apply/:token" element={<RentalApplication />} />
      <Route path="*" element={<Placeholder label="404 — Not Found" />} />
    </>
  );
}
