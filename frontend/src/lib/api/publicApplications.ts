import { apiClient } from "@/lib/apiClient";

export interface ApplyUnit {
  id: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: string;
  sqft: number | null;
  baseRent: string;
  property: { name: string; addressLine1: string; city: string; state: string };
}

export function getPublicApplication(token: string) {
  return apiClient.get<{ unit: ApplyUnit }>(`/public/apply/${token}`);
}

export interface ReferenceEntry {
  name: string;
  relationship: string;
  phone: string;
}

export function submitApplication(
  token: string,
  payload: {
    applicantName: string;
    applicantEmail: string;
    applicantPhone?: string;
    employmentInfo?: string;
    income?: number;
    priorAddress?: string;
    references?: ReferenceEntry[];
  },
) {
  return apiClient.post<{ application: unknown }>(`/public/apply/${token}`, payload);
}
