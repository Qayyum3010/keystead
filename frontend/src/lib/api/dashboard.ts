import { apiClient } from "@/lib/apiClient";

export interface ExpiringLease {
  id: string;
  endDate: string;
  rentAmount: number;
  unit: {
    id: string;
    unitNumber: string;
    property: { id: string; name: string };
  };
  tenant: { id: string; fullName: string } | null;
}

export interface LandlordDashboardData {
  occupancyRate: number;
  totalUnits: number;
  occupiedUnits: number;
  incomeCollected: number;
  incomeExpected: number;
  openTickets: number;
  expiringLeases: ExpiringLease[];
}

export function getLandlordDashboard() {
  return apiClient.get<LandlordDashboardData>("/dashboard/landlord");
}