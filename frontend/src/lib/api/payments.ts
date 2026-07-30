import { apiClient } from "@/lib/apiClient";
import type { Payment, PaymentStatus } from "@/lib/api/leases";

export interface PaymentsSummary {
  collected: number;
  overdue: number;
  expected: number;
  leaseCount: number;
  paymentCount: number;
}

export function getPaymentsSummary(
  params: { propertyId?: string; unitId?: string } = {},
) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  const qs = query.toString();
  return apiClient.get<PaymentsSummary>(`/payments/summary${qs ? `?${qs}` : ""}`);
}

export interface PaymentWithLeaseInfo extends Payment {
  lease: {
    tenant: { fullName: string };
    unit: { unitNumber: string; property: { name: string } };
  };
}

export function listPayments(
  params: {
    propertyId?: string;
    unitId?: string;
    status?: PaymentStatus;
    page?: number;
    pageSize?: number;
  } = {},
) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  if (params.status) query.set("status", params.status);
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));
  const qs = query.toString();
  return apiClient.get<{
    payments: PaymentWithLeaseInfo[];
    total: number;
    page: number;
    pageSize: number;
  }>(`/payments${qs ? `?${qs}` : ""}`);
}

export function getPaymentsExportUrl(
  params: { propertyId?: string; unitId?: string } = {},
) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  const qs = query.toString();
  const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";
  return `${API_BASE}/payments/export${qs ? `?${qs}` : ""}`;
}

export interface CreateManualPaymentPayload {
  amount: number;
  type?: "RENT" | "LATE_FEE" | "DEPOSIT" | "OTHER";
  method: "CASH" | "CHECK" | "OTHER";
  dueDate?: string;
  paidDate?: string;
  notes?: string;
}

export function createManualPayment(
  leaseId: string,
  payload: CreateManualPaymentPayload,
) {
  return apiClient.post<{ payment: Payment }>(
    `/leases/${leaseId}/payments/manual`,
    payload,
  );
}

export function refundPayment(id: string, reason?: string) {
  return apiClient.post<{ payment: Payment }>(
    `/payments/${id}/refund`,
    reason ? { reason } : undefined,
  );
}
