import { apiClient, ApiError } from "@/lib/apiClient";

export interface Property {
  id: string;
  landlordId: string;
  name: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  currency: string;
  photoUrl: string | null;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePropertyPayload {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  currency?: string;
  photoUrl?: string | null;
}

export type UpdatePropertyPayload = Partial<CreatePropertyPayload>;

export function listProperties() {
  return apiClient.get<{ properties: Property[] }>("/properties");
}

export function createProperty(payload: CreatePropertyPayload) {
  return apiClient.post<{ property: Property }>("/properties", payload);
}

export function updateProperty(id: string, payload: UpdatePropertyPayload) {
  return apiClient.patch<{ property: Property }>(`/properties/${id}`, payload);
}

export function deleteProperty(id: string) {
  return apiClient.delete<void>(`/properties/${id}`);
}

export function archiveProperty(id: string) {
  return apiClient.post<{ property: Property }>(`/properties/${id}/archive`);
}

export function inviteManager(propertyId: string, email: string) {
  return apiClient.post<{ assignment: unknown }>(
    `/properties/${propertyId}/invite-manager`,
    { email },
  );
}

export { ApiError };
