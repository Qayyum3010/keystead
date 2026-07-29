import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listPayments,
  getPaymentsSummary,
  createManualPayment,
  refundPayment,
  type PaymentWithLeaseInfo,
  type PaymentsSummary,
  type CreateManualPaymentPayload,
} from "@/lib/api/payments";
import type { PaymentStatus } from "@/lib/api/leases";
import { leasesKeys } from "@/hooks/queries/useLeases";

export const paymentsKeys = {
  all: ["payments"] as const,
  list: (params: {
    propertyId?: string;
    unitId?: string;
    status?: PaymentStatus;
    page?: number;
    pageSize?: number;
  }) => [...paymentsKeys.all, "list", params] as const,
  summary: (params: { propertyId?: string; unitId?: string }) =>
    [...paymentsKeys.all, "summary", params] as const,
};

export function usePayments(
  params: {
    propertyId?: string;
    unitId?: string;
    status?: PaymentStatus;
    page?: number;
    pageSize?: number;
  } = {},
) {
  return useQuery({
    queryKey: paymentsKeys.list(params),
    queryFn: () => listPayments(params),
  });
}

export function usePaymentsSummary(
  params: { propertyId?: string; unitId?: string } = {},
) {
  return useQuery({
    queryKey: paymentsKeys.summary(params),
    queryFn: () => getPaymentsSummary(params),
    staleTime: 30_000,
  });
}

export function useCreateManualPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      leaseId,
      payload,
    }: {
      leaseId: string;
      payload: CreateManualPaymentPayload;
    }) => createManualPayment(leaseId, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: paymentsKeys.all });
      queryClient.invalidateQueries({ queryKey: leasesKeys.detail(variables.leaseId) });
    },
  });
}

export function useRefundPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      refundPayment(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentsKeys.all });
    },
  });
}

export type { PaymentWithLeaseInfo, PaymentsSummary };
