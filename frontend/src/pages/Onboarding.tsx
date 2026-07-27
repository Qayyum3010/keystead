import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import StepProperty from "@/components/onboarding/StepProperty";
import StepUnit from "@/components/onboarding/StepUnit";
import StepInvite from "@/components/onboarding/StepInvite";
import {
  isStepPropertyValid,
  isStepUnitValid,
  type PropertyFormData,
  type UnitFormData,
  type InviteFormData,
} from "@/lib/onboardingValidation";
import { createProperty, ApiError as PropertyApiError } from "@/lib/api/properties";
import { createUnit, ApiError as UnitApiError } from "@/lib/api/units";
import { useToast } from "@/hooks/useToast";

const STEPS = [
  { number: 1, label: "Add Property" },
  { number: 2, label: "Add Unit" },
  { number: 3, label: "Invite Tenant" },
] as const;

export default function Onboarding() {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [propertyData, setPropertyData] = useState<PropertyFormData>({
    name: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [propertyId, setPropertyId] = useState<string | null>(null);

  const [unitData, setUnitData] = useState<UnitFormData>({
    unitNumber: "",
    bedrooms: "1",
    bathrooms: "1",
    sqft: "",
    baseRent: "",
  });
  const [unitId, setUnitId] = useState<string | null>(null);

  const [inviteData, setInviteData] = useState<InviteFormData>({
    tenantFullName: "",
    tenantEmail: "",
  });

  async function handleNextFromStep1() {
    if (!isStepPropertyValid(propertyData)) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const { property } = await createProperty({
        name: propertyData.name,
        addressLine1: propertyData.addressLine1,
        addressLine2: propertyData.addressLine2 || undefined,
        city: propertyData.city,
        state: propertyData.state,
        postalCode: propertyData.postalCode,
      });
      setPropertyId(property.id);
      setStep(2);
    } catch (err) {
      const message =
        err instanceof PropertyApiError ? err.message : "Couldn't create the property.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleNextFromStep2() {
    if (!propertyId || !isStepUnitValid(unitData)) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const { unit } = await createUnit({
        propertyId,
        unitNumber: unitData.unitNumber,
        bedrooms: Number(unitData.bedrooms),
        bathrooms: Number(unitData.bathrooms),
        sqft: unitData.sqft ? Number(unitData.sqft) : undefined,
        baseRent: Number(unitData.baseRent),
      });
      setUnitId(unit.id);
      setStep(3);
    } catch (err) {
      const message =
        err instanceof UnitApiError ? err.message : "Couldn't create the unit.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFinishStep3() {
    if (inviteData.tenantEmail && unitId) {
      // No standalone invite-tenant endpoint exists — the real invite fires as
      // part of lease creation. Hand off with prefilled query params instead
      // of faking success here.
      const params = new URLSearchParams({
        unitId,
        tenantEmail: inviteData.tenantEmail,
        tenantFullName: inviteData.tenantFullName,
      });
      navigate(`/leases/new?${params.toString()}`, { replace: true });
      return;
    }
    navigate("/dashboard", { replace: true });
  }

  function handleSkipAll() {
    navigate("/dashboard", { replace: true });
  }

  const canProceedStep1 = isStepPropertyValid(propertyData);
  const canProceedStep2 = isStepUnitValid(unitData);

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center px-4 py-8 md:py-12">
      {/* Step indicator — desktop/tablet */}
      <nav className="hidden sm:flex items-center gap-4 md:gap-8 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.number} className="flex items-center gap-4 md:gap-8">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border transition-colors ${
                  step === s.number
                    ? "bg-primary text-on-primary border-primary"
                    : step > s.number
                      ? "bg-success text-on-primary border-success"
                      : "bg-surface-container-highest text-surface-on-surface-variant border-outline-variant"
                }`}
              >
                {step > s.number ? <Check size={18} /> : s.number}
              </div>
              <span
                className={`text-label-md ${
                  step === s.number
                    ? "text-primary font-semibold"
                    : "text-surface-on-surface-variant"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="w-8 md:w-16 h-px bg-outline-variant mt-[-20px]" />
            )}
          </div>
        ))}
      </nav>

      {/* Step indicator — mobile */}
      <div className="sm:hidden mb-6 text-center">
        <p className="text-label-md text-primary font-semibold">
          Step {step} of {STEPS.length}
        </p>
        <p className="text-body-sm text-surface-on-surface-variant">
          {STEPS[step - 1].label}
        </p>
      </div>

      <div className="w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-outline-variant bg-surface-container-lowest">
          <h1 className="text-headline-sm md:text-headline-md text-primary font-bold">
            {step === 1 && "New Property Details"}
            {step === 2 && "Add Your First Unit"}
            {step === 3 && "Invite Your First Tenant"}
          </h1>
          <p className="text-body-sm text-surface-on-surface-variant mt-1">
            {step === 1 && "Provide the basic information to start managing your asset."}
            {step === 2 && "Every property needs at least one unit to manage."}
            {step === 3 && "Optional — you can always do this later."}
          </p>
        </div>

        {step === 1 && <StepProperty data={propertyData} onChange={setPropertyData} />}
        {step === 2 && (
          <StepUnit
            data={unitData}
            onChange={setUnitData}
            propertyName={propertyData.name || "your property"}
          />
        )}
        {step === 3 && <StepInvite data={inviteData} onChange={setInviteData} />}

        {error && <p className="px-4 sm:px-6 text-[13px] text-error">{error}</p>}

        <div className="p-4 sm:p-6 bg-surface-container-low flex justify-between items-center gap-3">
          <button
            type="button"
            onClick={handleSkipAll}
            className="min-h-[44px] px-4 rounded-lg text-primary text-label-md hover:bg-primary/5 transition-colors"
          >
            Skip for now
          </button>

          {step === 1 && (
            <button
              type="button"
              disabled={!canProceedStep1 || isSubmitting}
              onClick={handleNextFromStep1}
              className={`min-h-[44px] px-6 rounded-lg font-semibold text-label-md flex items-center gap-2 transition-all ${
                canProceedStep1 && !isSubmitting
                  ? "bg-primary text-on-primary hover:opacity-90 active:scale-[0.98]"
                  : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
              }`}
            >
              <span>{isSubmitting ? "Saving…" : "Next"}</span>
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          )}
          {step === 2 && (
            <button
              type="button"
              disabled={!canProceedStep2 || isSubmitting}
              onClick={handleNextFromStep2}
              className={`min-h-[44px] px-6 rounded-lg font-semibold text-label-md flex items-center gap-2 transition-all ${
                canProceedStep2 && !isSubmitting
                  ? "bg-primary text-on-primary hover:opacity-90 active:scale-[0.98]"
                  : "bg-surface-container text-surface-on-surface-variant cursor-not-allowed"
              }`}
            >
              <span>{isSubmitting ? "Saving…" : "Next"}</span>
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          )}
          {step === 3 && (
            <button
              type="button"
              onClick={handleFinishStep3}
              className="min-h-[44px] px-6 rounded-lg font-semibold text-label-md bg-primary text-on-primary hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-2"
            >
              <span>
                {inviteData.tenantEmail ? "Continue to Create Lease" : "Finish"}
              </span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
