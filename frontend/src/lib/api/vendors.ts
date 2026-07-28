import { apiClient } from "@/lib/apiClient";

export interface Vendor {
  id: string;
  landlordId: string;
  name: string;
  trade: string | null;
  phone: string | null;
  notes: string | null;
  createdAt: string;
}

export function listVendors() {
  return apiClient.get<{ vendors: Vendor[] }>("/vendors");
}

export function createVendor(payload: {
  name: string;
  trade?: string;
  phone?: string;
  notes?: string;
}) {
  return apiClient.post<{ vendor: Vendor }>("/vendors", payload);
}

export function updateVendor(
  id: string,
  payload: Partial<{ name: string; trade: string; phone: string; notes: string }>,
) {
  return apiClient.patch<{ vendor: Vendor }>(`/vendors/${id}`, payload);
}

export function deleteVendor(id: string) {
  return apiClient.delete<void>(`/vendors/${id}`);
}
