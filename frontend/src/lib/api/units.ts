import { apiClient, ApiError } from "@/lib/apiClient";

export type UnitStatus = "VACANT" | "OCCUPIED" | "MAINTENANCE";

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number | null;
  baseRent: number;
  status: UnitStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUnitPayload {
  propertyId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  sqft?: number;
  baseRent: number;
}

export type UpdateUnitPayload = Partial<Omit<CreateUnitPayload, "propertyId">> & {
  status?: UnitStatus;
};

export function listUnits(propertyId: string) {
  return apiClient.get<{ units: Unit[] }>(`/units?propertyId=${propertyId}`);
}

export function getUnit(id: string) {
  return apiClient.get<{ unit: Unit }>(`/units/${id}`);
}

export function createUnit(payload: CreateUnitPayload) {
  return apiClient.post<{ unit: Unit }>("/units", payload);
}

export function updateUnit(id: string, payload: UpdateUnitPayload) {
  return apiClient.patch<{ unit: Unit }>(`/units/${id}`, payload);
}

export function deleteUnit(id: string) {
  return apiClient.delete<void>(`/units/${id}`);
}

export { ApiError };
