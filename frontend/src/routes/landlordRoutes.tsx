import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import LandlordLayout from "@/layouts/LandlordLayout";
import Onboarding from "@/pages/Onboarding";
import LandlordDashboard from "@/pages/LandlordDashboard";
import PropertiesList from "@/pages/PropertiesList";
import PropertyForm from "@/pages/PropertyForm";
import PropertyDetail from "@/pages/PropertyDetail";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="p-6">
      <h1 className="text-headline-md font-bold text-on-surface">{label}</h1>
      <p className="text-surface-on-surface-variant mt-2">
        Placeholder — built out in Phase 7.
      </p>
    </div>
  );
}

export function LandlordRoutes() {
  return (
    <>
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute allowedRoles={["landlord", "property_manager"]}>
            <Onboarding />
          </ProtectedRoute>
        }
      />
      <Route
        element={
          <ProtectedRoute allowedRoles={["landlord", "property_manager"]}>
            <LandlordLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<LandlordDashboard />} />
        <Route path="/properties" element={<PropertiesList />} />
        <Route path="/properties/new" element={<PropertyForm />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
        <Route path="/properties/:id/edit" element={<PropertyForm />} />
        <Route path="/units/:id" element={<Placeholder label="Unit Detail" />} />
        <Route path="/leases" element={<Placeholder label="Leases" />} />
        <Route path="/leases/new" element={<Placeholder label="Create Lease" />} />
        <Route path="/leases/:id" element={<Placeholder label="Lease Detail" />} />
        <Route path="/payments" element={<Placeholder label="Payments" />} />
        <Route path="/maintenance" element={<Placeholder label="Maintenance Queue" />} />
        <Route
          path="/maintenance/:id"
          element={<Placeholder label="Maintenance Detail" />}
        />
        <Route path="/tenants" element={<Placeholder label="Tenants" />} />
        <Route path="/tenants/:id" element={<Placeholder label="Tenant Detail" />} />
        <Route path="/team" element={<Placeholder label="Team" />} />
        <Route path="/reports" element={<Placeholder label="Reports" />} />
        <Route
          path="/settings/profile"
          element={<Placeholder label="Settings — Profile" />}
        />
        <Route
          path="/settings/notifications"
          element={<Placeholder label="Settings — Notifications" />}
        />
        <Route
          path="/settings/billing"
          element={<Placeholder label="Settings — Billing" />}
        />
      </Route>
    </>
  );
}
