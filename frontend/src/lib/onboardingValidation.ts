export interface PropertyFormData {
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface UnitFormData {
  unitNumber: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  baseRent: string;
}

export interface InviteFormData {
  tenantFullName: string;
  tenantEmail: string;
}

export function isStepPropertyValid(data: PropertyFormData): boolean {
  return Boolean(
    data.name.trim() &&
    data.addressLine1.trim() &&
    data.city.trim() &&
    data.state.trim() &&
    data.postalCode.trim(),
  );
}

export function isStepUnitValid(data: UnitFormData): boolean {
  return Boolean(
    data.unitNumber.trim() &&
    data.bedrooms !== "" &&
    data.bathrooms !== "" &&
    data.baseRent !== "" &&
    Number(data.baseRent) > 0,
  );
}
