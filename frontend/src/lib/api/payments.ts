import { apiClient } from "@/lib/apiClient";

export interface PaymentsSummary {
  collected: number;
  overdue: number;
  expected: number;
  leaseCount: number;
  paymentCount: number;
}

export function getPaymentsSummary(params: { propertyId?: string; unitId?: string } = {}) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  const qs = query.toString();
  return apiClient.get<PaymentsSummary>(`/payments/summary${qs ? `?${qs}` : ""}`);
}