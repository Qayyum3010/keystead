import { apiClient } from "@/lib/apiClient";

export interface Tenant {
  tenantId: string;
  fullName: string;
  email: string;
  phone: string | null;
  leaseId: string;
  rentAmount: number;
  leaseEndDate: string;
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
