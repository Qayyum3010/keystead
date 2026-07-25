export type UserRole = "landlord" | "property_manager" | "tenant";

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: UserRole;
  preferredLanguage: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  landlordId: string;
  name: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  zipCode: string;
  currency: string;
  isArchived: boolean;
  createdAt: string;
}

export type UnitStatus = "vacant" | "occupied" | "maintenance";

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number | null;
  baseRent: number;
  status: UnitStatus;
  createdAt: string;
}

export type LeaseStatus = "active" | "expired" | "terminated";
export type LateFeeType = "none" | "flat" | "percent";

export interface Lease {
  id: string;
  unitId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  depositAmount: number | null;
  rentDueDay: number;
  lateFeeType: LateFeeType;
  lateFeeAmount: number | null;
  gracePeriodDays: number;
  status: LeaseStatus;
  leaseDocumentUrl: string | null;
  createdAt: string;
}

export type PaymentType = "rent" | "late_fee" | "deposit" | "other";
export type PaymentMethod =
  | "stripe_card"
  | "stripe_ach"
  | "cash"
  | "check"
  | "other";
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export interface Payment {
  id: string;
  leaseId: string;
  amount: number;
  paymentType: PaymentType;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  dueDate: string;
  paidDate: string | null;
  stripePaymentIntentId: string | null;
  recordedBy: string | null;
  notes: string | null;
  createdAt: string;
}

export type MaintenancePriority = "low" | "medium" | "high" | "urgent";
export type MaintenanceStatus = "open" | "in_progress" | "resolved" | "closed";

export interface MaintenanceRequest {
  id: string;
  unitId: string;
  tenantId: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assignedTo: string | null;
  vendorId: string | null;
  estimatedResolutionDate: string | null;
  createdAt: string;
  resolvedAt: string | null;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  payload: Record<string, unknown>;
  readAt: string | null;
  createdAt: string;
}
