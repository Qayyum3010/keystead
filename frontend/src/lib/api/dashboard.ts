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

// ── Tenant dashboard (7.29.2) ────────────────────────────────────────

export interface TenantDashboardLease {
  id: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  status: "ACTIVE" | "EXPIRED" | "TERMINATED";
  unit: {
    id: string;
    unitNumber: string;
    property: {
      id: string;
      name: string;
      addressLine1: string;
      city: string;
      state: string;
    };
  };
}

export interface TenantDashboardData {
  balance: number;
  lease: TenantDashboardLease | null;
  openTickets: number;
}

export function getTenantDashboard() {
  return apiClient.get<TenantDashboardData>("/dashboard/tenant");
}
