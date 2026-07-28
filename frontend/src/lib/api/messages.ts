import { apiClient } from "@/lib/apiClient";

export interface Message {
  id: string;
  leaseId: string;
  senderId: string;
  body: string;
  readAt: string | null;
  createdAt: string;
  sender: { id: string; fullName: string; role: string };
}

export function listMessages(leaseId: string) {
  return apiClient.get<{ messages: Message[] }>(`/leases/${leaseId}/messages`);
}

export function sendMessage(leaseId: string, body: string) {
  return apiClient.post<{ message: Message }>(`/leases/${leaseId}/messages`, { body });
}

export function markMessageRead(id: string) {
  return apiClient.patch<{ message: Message }>(`/messages/${id}/read`);
}
