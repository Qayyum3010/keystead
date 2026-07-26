import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import TenantLayout from "@/layouts/TenantLayout";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="p-4">
      <h1 className="text-headline-sm font-bold text-on-surface">{label}</h1>
      <p className="text-surface-on-surface-variant mt-2">
        Placeholder — built out in Phase 7.
      </p>
    </div>
  );
}

export function TenantRoutes() {
  return (
    <>
      <Route
        element={
          <ProtectedRoute allowedRoles={["tenant"]}>
            <TenantLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/portal" element={<Placeholder label="Home" />} />
        <Route path="/portal/lease" element={<Placeholder label="Lease" />} />
        <Route path="/portal/payments" element={<Placeholder label="Payments" />} />
        <Route path="/portal/payments/pay" element={<Placeholder label="Pay Rent" />} />
        <Route path="/portal/maintenance" element={<Placeholder label="Maintenance" />} />
        <Route
          path="/portal/maintenance/new"
          element={<Placeholder label="New Request" />}
        />
        <Route
          path="/portal/maintenance/:id"
          element={<Placeholder label="Request Detail" />}
        />
        <Route path="/portal/settings" element={<Placeholder label="Settings" />} />
      </Route>
    </>
  );
}
