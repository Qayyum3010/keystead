import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listUnits,
  getUnit,
  createUnit,
  updateUnit,
  deleteUnit,
  type Unit,
  type CreateUnitPayload,
  type UpdateUnitPayload,
} from "@/lib/api/units";

export const unitsKeys = {
  all: ["units"] as const,
  list: (propertyId: string) => [...unitsKeys.all, "list", propertyId] as const,
  detail: (id: string) => [...unitsKeys.all, "detail", id] as const,
};

export function useUnits(propertyId: string | undefined) {
  return useQuery({
    queryKey: unitsKeys.list(propertyId ?? ""),
    queryFn: async () => (await listUnits(propertyId!)).units,
    enabled: Boolean(propertyId),
  });
}

export function useUnit(id: string | undefined) {
  return useQuery({
    queryKey: unitsKeys.detail(id ?? ""),
    queryFn: async () => (await getUnit(id!)).unit,
    enabled: Boolean(id),
  });
}

export function useCreateUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateUnitPayload) => createUnit(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: unitsKeys.list(data.unit.propertyId) });
    },
  });
}

export function useUpdateUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateUnitPayload }) =>
      updateUnit(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: unitsKeys.detail(data.unit.id) });
      queryClient.invalidateQueries({ queryKey: unitsKeys.list(data.unit.propertyId) });
    },
  });
}

export function useDeleteUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string; propertyId: string }) => deleteUnit(id),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: unitsKeys.list(variables.propertyId) });
    },
  });
}

export type { Unit };
