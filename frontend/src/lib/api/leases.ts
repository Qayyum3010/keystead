import { apiClient, ApiError } from "@/lib/apiClient";

export type LeaseStatus = "ACTIVE" | "EXPIRED" | "TERMINATED";
export type LateFeeType = "NONE" | "FLAT" | "PERCENT";

export interface Lease {
  id: string;
  unitId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  depositAmount: number | null;
  rentDueDay: number;
  lateFeeType: LateFeeType;
  lateFeeAmount: number | null;
  gracePeriodDays: number;
  status: LeaseStatus;
  leaseDocumentUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeasePayload {
  unitId: string;
  tenantEmail: string;
  tenantFullName: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  depositAmount?: number;
  rentDueDay: number;
  lateFeeType?: LateFeeType;
  lateFeeAmount?: number;
  gracePeriodDays?: number;
}

export interface RenewLeasePayload {
  startDate: string;
  endDate: string;
  rentAmount?: number;
  depositAmount?: number;
  rentDueDay?: number;
  lateFeeType?: LateFeeType;
  lateFeeAmount?: number;
  gracePeriodDays?: number;
}

export function listLeases(
  params: { propertyId?: string; unitId?: string; status?: LeaseStatus } = {},
) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  if (params.status) query.set("status", params.status);
  const qs = query.toString();
  return apiClient.get<{ leases: Lease[] }>(`/leases${qs ? `?${qs}` : ""}`);
}

export function getLease(id: string) {
  return apiClient.get<{ lease: Lease }>(`/leases/${id}`);
}

export function createLease(payload: CreateLeasePayload) {
  return apiClient.post<{ lease: Lease }>("/leases", payload);
}

export function terminateLease(id: string) {
  return apiClient.post<{ lease: Lease }>(`/leases/${id}/terminate`);
}

export function renewLease(id: string, payload: RenewLeasePayload) {
  return apiClient.post<{ lease: Lease; previousLeaseId: string }>(
    `/leases/${id}/renew`,
    payload,
  );
}

export function getLeaseDocument(id: string) {
  return apiClient.get<{ url: string }>(`/leases/${id}/document`);
}

export { ApiError };
