import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listLeases,
  getLease,
  createLease,
  terminateLease,
  renewLease,
  signLease,
  getLeaseDocument,
  createStripePaymentIntent,
  type Lease,
  type LeaseStatus,
  type CreateLeasePayload,
  type RenewLeasePayload,
} from "@/lib/api/leases";

export const leasesKeys = {
  all: ["leases"] as const,
  list: (params: { propertyId?: string; unitId?: string; status?: LeaseStatus }) =>
    [...leasesKeys.all, "list", params] as const,
  detail: (id: string) => [...leasesKeys.all, "detail", id] as const,
};

export function useLeases(
  params: { propertyId?: string; unitId?: string; status?: LeaseStatus } = {},
) {
  return useQuery({
    queryKey: leasesKeys.list(params),
    queryFn: async () => (await listLeases(params)).leases,
  });
}

export function useLease(id: string | undefined) {
  return useQuery({
    queryKey: leasesKeys.detail(id ?? ""),
    queryFn: async () => (await getLease(id!)).lease,
    enabled: Boolean(id),
  });
}

export function useCreateLease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateLeasePayload) => createLease(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leasesKeys.all });
    },
  });
}

export function useTerminateLease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => terminateLease(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: leasesKeys.detail(data.lease.id) });
      queryClient.invalidateQueries({ queryKey: leasesKeys.all });
    },
  });
}

export function useRenewLease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: RenewLeasePayload }) =>
      renewLease(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leasesKeys.all });
    },
  });
}

export function useSignLease() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      leaseId,
      signatureImageDataUrl,
    }: {
      leaseId: string;
      signatureImageDataUrl: string;
    }) => signLease(leaseId, signatureImageDataUrl),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: leasesKeys.detail(variables.leaseId) });
    },
  });
}

export function useLeaseDocument(id: string | undefined) {
  return useQuery({
    queryKey: [...leasesKeys.detail(id ?? ""), "document"] as const,
    queryFn: async () => (await getLeaseDocument(id!)).url,
    enabled: Boolean(id),
    staleTime: 5 * 60_000,
  });
}

export function useCreateStripePaymentIntent() {
  return useMutation({
    mutationFn: ({
      leaseId,
      payload,
    }: {
      leaseId: string;
      payload?: { amount?: number; paymentId?: string };
    }) => createStripePaymentIntent(leaseId, payload),
  });
}

export type { Lease };
