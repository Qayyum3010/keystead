import { apiClient } from "@/lib/apiClient";

export type MaintenancePriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type MaintenanceStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export interface MaintenanceComment {
  id: string;
  comment: string;
  createdAt: string;
  author: { id: string; fullName: string; role: string };
}

export interface MaintenancePhoto {
  id: string;
  photoUrl: string;
  uploadedAt: string;
}

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  createdAt: string;
  resolvedAt: string | null;
  unit: {
    id: string;
    unitNumber: string;
    property: { id: string; name: string };
  };
  tenant: { id: string; fullName: string };
  assignedToUser: { id: string; fullName: string } | null;
  _count: { photos: number };
  photos?: MaintenancePhoto[];
  comments?: MaintenanceComment[];
}

export function listMaintenanceRequests(
  params: {
    propertyId?: string;
    unitId?: string;
    status?: MaintenanceStatus;
    priority?: MaintenancePriority;
  } = {},
) {
  const query = new URLSearchParams();
  if (params.propertyId) query.set("propertyId", params.propertyId);
  if (params.unitId) query.set("unitId", params.unitId);
  if (params.status) query.set("status", params.status);
  if (params.priority) query.set("priority", params.priority);
  const qs = query.toString();
  return apiClient.get<{ maintenanceRequests: MaintenanceRequest[] }>(
    `/maintenance-requests${qs ? `?${qs}` : ""}`,
  );
}

export function getMaintenanceRequest(id: string) {
  return apiClient.get<{ maintenanceRequest: MaintenanceRequest }>(
    `/maintenance-requests/${id}`,
  );
}

export function updateMaintenanceStatus(id: string, status: MaintenanceStatus) {
  return apiClient.patch<{ maintenanceRequest: MaintenanceRequest }>(
    `/maintenance-requests/${id}/status`,
    { status },
  );
}

export function addMaintenanceComment(id: string, comment: string) {
  return apiClient.post<{ comment: MaintenanceComment }>(
    `/maintenance-requests/${id}/comments`,
    { comment },
  );
}

export function createMaintenanceRequest(payload: {
  unitId: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
}) {
  return apiClient.post<{ maintenanceRequest: MaintenanceRequest }>(
    "/maintenance-requests",
    payload,
  );
}

export function addMaintenancePhoto(id: string, photoUrl: string) {
  return apiClient.post<{ photo: MaintenancePhoto }>(
    `/maintenance-requests/${id}/photos`,
    { photoUrl },
  );
}


export function assignMaintenanceRequest(id: string, assignedTo: string) {
  return apiClient.post<{ maintenanceRequest: MaintenanceRequest }>(
    `/maintenance-requests/${id}/assign`,
    { assignedTo },
  );
}