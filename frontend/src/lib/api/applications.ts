import { apiClient } from "@/lib/apiClient";

export type ApplicationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface RentalApplication {
  id: string;
  unitId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string | null;
  employmentInfo: string | null;
  income: number | null;
  priorAddress: string | null;
  references: { name: string; relationship: string; phone: string }[] | null;
  status: ApplicationStatus;
  reviewedBy: string | null;
  createdAt: string;
  unit: {
    id: string;
    unitNumber: string;
    property: { id: string; name: string };
  };
}

export function listApplications(
  params: { status?: ApplicationStatus; unitId?: string } = {},
) {
  const qs = new URLSearchParams();
  if (params.status) qs.set("status", params.status);
  if (params.unitId) qs.set("unitId", params.unitId);
  const query = qs.toString();
  return apiClient.get<{ applications: RentalApplication[] }>(
    `/applications${query ? `?${query}` : ""}`,
  );
}

export function getApplication(id: string) {
  return apiClient.get<{ application: RentalApplication }>(`/applications/${id}`);
}

export function updateApplicationStatus(id: string, status: "APPROVED" | "REJECTED") {
  return apiClient.patch<{ application: RentalApplication }>(
    `/applications/${id}/status`,
    { status },
  );
}

export function convertApplicationToLease(
  id: string,
  payload: {
    startDate: string;
    endDate: string;
    rentAmount: number;
    depositAmount?: number;
    rentDueDay: number;
    lateFeeType: "NONE" | "FLAT" | "PERCENT";
    lateFeeAmount?: number;
    gracePeriodDays: number;
  },
) {
  return apiClient.post<{ lease: unknown; applicationId: string }>(
    `/applications/${id}/convert-to-lease`,
    payload,
  );
}
