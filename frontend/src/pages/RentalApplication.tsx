import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Plus, X, CheckCircle2 } from "lucide-react";
import {
  getPublicApplication,
  submitApplication,
  type ApplyUnit,
  type ReferenceEntry,
} from "@/lib/api/publicApplications";
import { useToast } from "@/hooks/useToast";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

const emptyReference: ReferenceEntry = { name: "", relationship: "", phone: "" };

export default function RentalApplication() {
  const { token } = useParams();
  const toast = useToast();
  const [unit, setUnit] = useState<ApplyUnit | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [employmentInfo, setEmploymentInfo] = useState("");
  const [income, setIncome] = useState("");
  const [priorAddress, setPriorAddress] = useState("");
  const [references, setReferences] = useState<ReferenceEntry[]>([{ ...emptyReference }]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const { unit: result } = await getPublicApplication(token);
        if (!cancelled) setUnit(result);
      } catch {
        if (!cancelled) setNotFound(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  function updateReference(index: number, field: keyof ReferenceEntry, value: string) {
    setReferences((prev) =>
      prev.map((r, i) => (i === index ? { ...r, [field]: value } : r)),
    );
  }
  function addReference() {
    setReferences((prev) => [...prev, { ...emptyReference }]);
  }
  function removeReference(index: number) {
    setReferences((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !applicantName.trim() || !applicantEmail.trim()) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setIsSubmitting(true);
    try {
      await submitApplication(token, {
        applicantName: applicantName.trim(),
        applicantEmail: applicantEmail.trim(),
        applicantPhone: applicantPhone || undefined,
        employmentInfo: employmentInfo || undefined,
        income: income ? Number(income) : undefined,
        priorAddress: priorAddress || undefined,
        references: references.filter((r) => r.name.trim()),
      });
      setSubmitted(true);
    } catch {
      toast.error("Couldn't submit your application — please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center text-body-sm text-surface-on-surface-variant">
        Loading...
      </div>
    );
  }

  if (notFound || !unit) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center text-center px-4">
        <p className="text-body-sm text-surface-on-surface-variant">
          This application link isn't valid.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center text-center px-4">
        <div>
          <CheckCircle2 className="text-success mx-auto mb-4" size={40} />
          <h1 className="text-[20px] font-bold text-primary mb-2">
            Application Submitted
          </h1>
          <p className="text-body-sm text-surface-on-surface-variant">
            Thanks — the property manager will review your application and follow up soon.
          </p>
        </div>
      </div>
    );
  }

  // Single column at every breakpoint by construction (7.44.3) — the
  // max-width just centers the form, it never goes multi-column.
  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-[560px] mx-auto p-4 sm:p-6 md:p-8">
        <div className="mb-6">
          <h1 className="text-[20px] sm:text-[22px] font-bold text-primary mb-1">
            Rental Application
          </h1>
          <p className="text-[13px] text-surface-on-surface-variant">
            {unit.property.name} — Unit {unit.unitNumber} ·{" "}
            {formatCurrency(Number(unit.baseRent))}/mo
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="text-[14px] font-bold text-primary">Personal Information</h2>
            <input
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder="Full name"
              className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <input
              type="email"
              value={applicantEmail}
              onChange={(e) => setApplicantEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <input
              value={applicantPhone}
              onChange={(e) => setApplicantPhone(e.target.value)}
              placeholder="Phone"
              className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <input
              value={priorAddress}
              onChange={(e) => setPriorAddress(e.target.value)}
              placeholder="Current/prior address"
              className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="text-[14px] font-bold text-primary">Employment</h2>
            <textarea
              value={employmentInfo}
              onChange={(e) => setEmploymentInfo(e.target.value)}
              rows={3}
              placeholder="Employer, job title, length of employment..."
              className="w-full px-3 py-2.5 bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none resize-none"
            />
            <input
              type="number"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="Monthly income"
              className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-bold text-primary">References</h2>
              <button
                type="button"
                onClick={addReference}
                className="flex items-center gap-1 text-[12px] font-semibold text-secondary hover:text-primary"
              >
                <Plus size={14} /> Add
              </button>
            </div>
            {references.map((ref, i) => (
              <div
                key={i}
                className="border border-outline-variant rounded-lg p-3 space-y-2 relative"
              >
                {references.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeReference(i)}
                    aria-label="Remove reference"
                    className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-surface-on-surface-variant"
                  >
                    <X size={14} />
                  </button>
                )}
                <input
                  value={ref.name}
                  onChange={(e) => updateReference(i, "name", e.target.value)}
                  placeholder="Reference name"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <input
                  value={ref.relationship}
                  onChange={(e) => updateReference(i, "relationship", e.target.value)}
                  placeholder="Relationship (e.g. Former landlord)"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <input
                  value={ref.phone}
                  onChange={(e) => updateReference(i, "phone", e.target.value)}
                  placeholder="Phone"
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
