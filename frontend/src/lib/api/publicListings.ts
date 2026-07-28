import { apiClient } from "@/lib/apiClient";

export interface PublicListingPhoto {
  id: string;
  photoUrl: string;
  sortOrder: number;
}

export interface PublicListing {
  id: string;
  description: string | null;
  photos: PublicListingPhoto[];
  unit: {
    unitNumber: string;
    bedrooms: number;
    bathrooms: string;
    sqft: number | null;
    baseRent: string;
    property: { name: string; addressLine1: string; city: string; state: string };
  };
}

export function getPublicListing(id: string) {
  return apiClient.get<{ listing: PublicListing }>(`/public/listings/${id}`);
}

export function submitListingLead(
  id: string,
  payload: { name: string; email: string; phone?: string; message?: string },
) {
  return apiClient.post<{ lead: unknown }>(`/public/listings/${id}/leads`, payload);
}
