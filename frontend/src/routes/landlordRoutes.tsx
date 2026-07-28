import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import LandlordLayout from "@/layouts/LandlordLayout";
import Onboarding from "@/pages/Onboarding";
import LandlordDashboard from "@/pages/LandlordDashboard";
import PropertiesList from "@/pages/PropertiesList";
import PropertyForm from "@/pages/PropertyForm";
import PropertyDetail from "@/pages/PropertyDetail";
import UnitDetail from "@/pages/UnitDetail";
import LeasesList from "@/pages/LeasesList";
import CreateLease from "@/pages/CreateLease";
import LeaseDetail from "@/pages/LeaseDetail";
import PaymentsOverview from "@/pages/PaymentsOverview";
import MaintenanceQueue from "@/pages/MaintenanceQueue";
import MaintenanceDetailLandlord from "@/pages/MaintenanceDetailLandlord";
import TenantDirectory from "@/pages/TenantDirectory";
import TenantDetail from "@/pages/TenantDetail";
import Team from "@/pages/Team";
import Reports from "@/pages/Reports";
import AccountSettings from "@/pages/AccountSettings";
import NotificationSettings from "@/pages/NotificationSettings";
import EditListing from "@/pages/EditListing";
import ListingLeads from "@/pages/ListingLeads";
import ApplicationsDashboard from "@/pages/ApplicationsDashboard";
import ApplicationDetail from "@/pages/ApplicationDetail";
import VendorDirectory from "@/pages/VendorDirectory";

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
        <Route path="/units/:id" element={<UnitDetail />} />
        <Route path="/leases" element={<LeasesList />} />
        <Route path="/applications" element={<ApplicationsDashboard />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />
        <Route path="/leases/new" element={<CreateLease />} />
        <Route path="/leases/:id" element={<LeaseDetail />} />
        <Route path="/payments" element={<PaymentsOverview />} />
        <Route path="/maintenance" element={<MaintenanceQueue />} />
        <Route path="/maintenance/:id" element={<MaintenanceDetailLandlord />} />
        <Route path="/tenants" element={<TenantDirectory />} />
        <Route path="/tenants/:id" element={<TenantDetail />} />
        <Route path="/team" element={<Team />} />
        <Route path="/vendors" element={<VendorDirectory />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings/profile" element={<AccountSettings />} />
        <Route path="/settings/notifications" element={<NotificationSettings />} />
        <Route
          path="/settings/billing"
          element={<Placeholder label="Settings — Billing" />}
        />
        <Route path="/listings/new" element={<EditListing />} />
        <Route path="/listings/:id/edit" element={<EditListing />} />
        <Route path="/listings/:id/leads" element={<ListingLeads />} />
      </Route>
    </>
  );
}
