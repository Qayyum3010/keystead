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
  unit: {
    id: string;
    unitNumber: string;
    property: { id: string; name: string; addressLine1: string; city: string; state: string };
  };
  tenant: { id: string; fullName: string };
}

export type PaymentType = "RENT" | "LATE_FEE" | "DEPOSIT" | "OTHER";
export type PaymentMethod = "STRIPE_CARD" | "STRIPE_ACH" | "CASH" | "CHECK" | "OTHER";
export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";

export interface Payment {
  id: string;
  leaseId: string;
  amount: number;
  type: PaymentType;
  method: PaymentMethod;
  status: PaymentStatus;
  dueDate: string;
  paidDate: string | null;
  stripePaymentIntentId: string | null;
  recordedBy: string | null;
  notes: string | null;
  createdAt: string;
}

export function getLeasePayments(leaseId: string) {
  return apiClient.get<{ payments: Payment[] }>(`/leases/${leaseId}/payments`);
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

export interface LeaseSignatureResult {
  id: string;
  leaseId: string;
  signerId: string;
  signatureImageUrl: string;
  ipAddress: string;
  signedAt: string;
}

export function signLease(leaseId: string, signatureImageDataUrl: string) {
  return apiClient.post<{ signature: LeaseSignatureResult }>(`/leases/${leaseId}/sign`, {
    signatureImageDataUrl,
  });
}

export function createStripePaymentIntent(
  leaseId: string,
  payload: { amount?: number; paymentId?: string } = {},
) {
  return apiClient.post<{ clientSecret: string; paymentId: string }>(
    `/leases/${leaseId}/payments/stripe-intent`,
    payload,
  );
}

export { ApiError };
