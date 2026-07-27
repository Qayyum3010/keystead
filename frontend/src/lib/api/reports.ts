import { apiClient } from "@/lib/apiClient";

export interface IncomeByPropertyMonth {
  propertyId: string;
  propertyName: string;
  month: string; // "YYYY-MM"
  income: number;
}

export interface ReportsResponse {
  incomeByPropertyMonth: IncomeByPropertyMonth[];
  delinquencyRate: number;
}

export function getReports(months = 6) {
  return apiClient.get<ReportsResponse>(`/reports?months=${months}`);
}