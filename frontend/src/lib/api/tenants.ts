import { apiClient } from "@/lib/apiClient";

export interface Tenant {
  tenantId: string;
  fullName: string;
  email: string;
  phone: string | null;
  leaseId: string;
  rentAmount: number;
  leaseEndDate: string;
  balance: number;
  unit: {
    id: string;
    unitNumber: string;
    property: { id: string; name: string };
  };
}

export function listTenants(params: { propertyId?: string; search?: string } = {}) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.search) query.set("search", params.search);
  const qs = query.toString();
  return apiClient.get<{ tenants: Tenant[] }>(`/tenants${qs ? `?${qs}` : ""}`);
}

export interface TenantPayment {
  id: string;
  amount: number;
  type: string;
  method: string;
  status: string;
  dueDate: string;
  paidDate: string | null;
}

export interface TenantMaintenanceRequest {
  id: string;
  title: string;
  status: string;
  priority: string;
  createdAt: string;
  resolvedAt: string | null;
}

export interface TenantDetail {
  tenant: { id: string; fullName: string; email: string; phone: string | null };
  lease: {
    id: string;
    startDate: string;
    endDate: string;
    rentAmount: number;
    status: string;
    unit: { id: string; unitNumber: string; property: { id: string; name: string } };
  };
  payments: TenantPayment[];
  maintenanceRequests: TenantMaintenanceRequest[];
}

export function getTenantDetail(id: string) {
  return apiClient.get<TenantDetail>(`/tenants/${id}`);
}
