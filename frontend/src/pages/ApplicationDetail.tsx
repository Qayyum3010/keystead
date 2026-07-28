import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, XCircle, ArrowRightLeft } from "lucide-react";
import {
  getApplication,
  updateApplicationStatus,
  convertApplicationToLease,
  type RentalApplication,
} from "@/lib/api/applications";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-warning-amber/10 text-warning-amber",
  APPROVED: "bg-success/10 text-success",
  REJECTED: "bg-error-red/10 text-error-red",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [app, setApp] = useState<RentalApplication | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showConvertForm, setShowConvertForm] = useState(false);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [rentDueDay, setRentDueDay] = useState("1");
  const [isConverting, setIsConverting] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const { application } = await getApplication(id);
        if (!cancelled) setApp(application);
      } catch {
        if (!cancelled) toast.error("Couldn't load this application.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleStatusChange(status: "APPROVED" | "REJECTED") {
    if (!id) return;
    setIsUpdating(true);
    try {
      const { application } = await updateApplicationStatus(id, status);
      setApp(application);
      toast.success(
        status === "APPROVED" ? "Application approved." : "Application rejected.",
      );
    } catch {
      toast.error("Couldn't update status.");
    } finally {
      setIsUpdating(false);
    }
  }

  async function handleConvert(e: React.FormEvent) {
    e.preventDefault();
    if (!id || !startDate || !endDate || !rentAmount) {
      toast.error("Fill in the lease terms first.");
      return;
    }
    setIsConverting(true);
    try {
      await convertApplicationToLease(id, {
        startDate,
        endDate,
        rentAmount: Number(rentAmount),
        rentDueDay: Number(rentDueDay),
        lateFeeType: "NONE",
        gracePeriodDays: 0,
      });
      toast.success("Lease created.");
      navigate("/leases");
    } catch {
      toast.error(
        "Couldn't convert this application — check for an existing active lease on this unit.",
      );
    } finally {
      setIsConverting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-[720px] mx-auto p-4 sm:p-6 md:p-8 space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!app) {
    return (
      <div className="max-w-[720px] mx-auto p-4 text-center text-body-sm text-surface-on-surface-variant">
        Application not found.
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[20px] sm:text-[22px] font-bold text-primary">
            {app.applicantName}
          </h1>
          <p className="text-[12px] text-surface-on-surface-variant">
            {app.unit.property.name} — Unit {app.unit.unitNumber} ·{" "}
            {formatDate(app.createdAt)}
          </p>
        </div>
        <span
          className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-full shrink-0 ${STATUS_STYLES[app.status]}`}
        >
          {app.status}
        </span>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <h2 className="text-[14px] font-bold text-primary mb-3">Personal Information</h2>
        <dl className="space-y-2 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-surface-on-surface-variant">Email</dt>
            <dd className="text-on-surface">{app.applicantEmail}</dd>
          </div>
          {app.applicantPhone && (
            <div className="flex justify-between">
              <dt className="text-surface-on-surface-variant">Phone</dt>
              <dd className="text-on-surface">{app.applicantPhone}</dd>
            </div>
          )}
          {app.priorAddress && (
            <div className="flex justify-between">
              <dt className="text-surface-on-surface-variant">Prior Address</dt>
              <dd className="text-on-surface text-right">{app.priorAddress}</dd>
            </div>
          )}
        </dl>
      </div>

      {(app.employmentInfo || app.income) && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
          <h2 className="text-[14px] font-bold text-primary mb-3">Employment</h2>
          {app.employmentInfo && (
            <p className="text-[13px] text-on-surface mb-2">{app.employmentInfo}</p>
          )}
          {app.income && (
            <p className="text-[13px] text-surface-on-surface-variant">
              Monthly income: {formatCurrency(app.income)}
            </p>
          )}
        </div>
      )}

      {app.references && app.references.length > 0 && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
          <h2 className="text-[14px] font-bold text-primary mb-3">References</h2>
          <div className="space-y-3">
            {app.references.map((ref, i) => (
              <div key={i} className="text-[13px]">
                <p className="font-semibold text-on-surface">
                  {ref.name}{" "}
                  <span className="font-normal text-surface-on-surface-variant">
                    — {ref.relationship}
                  </span>
                </p>
                <p className="text-surface-on-surface-variant">{ref.phone}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions — stack full-width on mobile (7.46.3) */}
      {app.status === "PENDING" && (
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <button
            onClick={() => handleStatusChange("APPROVED")}
            disabled={isUpdating}
            className="flex-1 h-11 rounded-lg bg-success text-on-primary font-semibold text-[13px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <CheckCircle2 size={16} /> Approve
          </button>
          <button
            onClick={() => handleStatusChange("REJECTED")}
            disabled={isUpdating}
            className="flex-1 h-11 rounded-lg border border-error-red/30 text-error-red font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-error-red/5 transition-colors disabled:opacity-50"
          >
            <XCircle size={16} /> Reject
          </button>
        </div>
      )}

      {app.status === "APPROVED" && !showConvertForm && (
        <button
          onClick={() => setShowConvertForm(true)}
          className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
        >
          <ArrowRightLeft size={16} /> Convert to Lease
        </button>
      )}

      {showConvertForm && (
        <form
          onSubmit={handleConvert}
          className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-[14px] font-bold text-primary">Lease Terms</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-semibold text-surface-on-surface-variant mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-surface-on-surface-variant mb-1">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-surface-on-surface-variant mb-1">
                Monthly Rent
              </label>
              <input
                type="number"
                value={rentAmount}
                onChange={(e) => setRentAmount(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-surface-on-surface-variant mb-1">
                Rent Due Day
              </label>
              <input
                type="number"
                min={1}
                max={31}
                value={rentDueDay}
                onChange={(e) => setRentDueDay(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isConverting}
            className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
          >
            {isConverting ? "Creating Lease..." : "Create Lease"}
          </button>
        </form>
      )}
    </div>
  );
}
