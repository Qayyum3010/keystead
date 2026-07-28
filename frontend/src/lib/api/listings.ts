import { apiClient } from "@/lib/apiClient";

export interface ListingPhoto {
  id: string;
  photoUrl: string;
  sortOrder: number;
}

export interface Listing {
  id: string;
  unitId: string;
  description: string | null;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  photos: ListingPhoto[];
  unit: {
    id: string;
    unitNumber: string;
    bedrooms: number;
    bathrooms: string;
    sqft: number | null;
    baseRent: string;
    property: { name: string; addressLine1: string; city: string; state: string };
  };
}

export function getListing(id: string) {
  return apiClient.get<{ listing: Listing }>(`/listings/${id}`);
}

export function createListing(payload: { unitId: string; description?: string }) {
  return apiClient.post<{ listing: Listing }>("/listings", payload);
}

export function updateListing(id: string, payload: { description?: string }) {
  return apiClient.patch<{ listing: Listing }>(`/listings/${id}`, payload);
}

export function addListingPhoto(id: string, photoUrl: string) {
  return apiClient.post<{ photo: ListingPhoto }>(`/listings/${id}/photos`, { photoUrl });
}

export function publishListing(id: string) {
  return apiClient.post<{ listing: Listing }>(`/listings/${id}/publish`);
}

export function unpublishListing(id: string) {
  return apiClient.post<{ listing: Listing }>(`/listings/${id}/unpublish`);
}
