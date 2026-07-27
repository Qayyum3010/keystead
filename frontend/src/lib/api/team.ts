import { apiClient } from "@/lib/apiClient";

export type PropertyManagerStatus = "PENDING" | "ACTIVE" | "REVOKED";

export interface TeamMember {
  id: string;
  status: PropertyManagerStatus;
  createdAt: string;
  user: { id: string; fullName: string; email: string; phone: string | null };
  property: { id: string; name: string };
}

export function listTeam() {
  return apiClient.get<{ team: TeamMember[] }>("/team");
}

export function revokeTeamMember(id: string) {
  return apiClient.patch<{ propertyManager: unknown }>(`/team/${id}/revoke`);
}
