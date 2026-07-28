import { Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import TenantLayout from "@/layouts/TenantLayout";
import TenantDashboard from "@/pages/TenantDashboard";
import TenantLeaseView from "@/pages/TenantLeaseView";
import TenantPayments from "@/pages/TenantPayments";
import MakePayment from "@/pages/MakePayment";
import PaymentSuccess from "@/pages/PaymentSuccess";
import LeaseSignature from "@/pages/LeaseSignature";
import TenantMaintenanceList from "@/pages/TenantMaintenanceList";
import SubmitMaintenanceRequest from "@/pages/SubmitMaintenanceRequest";
import MaintenanceDetailTenant from "@/pages/MaintenanceDetailTenant";
import TenantAccountSettings from "@/pages/TenantAccountSettings";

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
        <Route path="/portal" element={<TenantDashboard />} />
        <Route path="/portal/lease" element={<TenantLeaseView />} />
        <Route path="/portal/lease/:id/sign" element={<LeaseSignature />} />
        <Route path="/portal/payments" element={<TenantPayments />} />
        <Route path="/portal/payments/pay" element={<MakePayment />} />
        <Route path="/portal/payments/success" element={<PaymentSuccess />} />
        <Route path="/portal/maintenance" element={<TenantMaintenanceList />} />
        <Route path="/portal/maintenance/new" element={<SubmitMaintenanceRequest />} />
        <Route path="/portal/maintenance/:id" element={<MaintenanceDetailTenant />} />
        <Route path="/portal/settings" element={<TenantAccountSettings />} />
      </Route>
    </>
  );
}
