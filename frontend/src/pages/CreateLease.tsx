import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Info } from "lucide-react";
import { listProperties, type Property } from "@/lib/api/properties";
import { listUnits, type Unit } from "@/lib/api/units";
import { createLease, ApiError } from "@/lib/api/leases";
import { useToast } from "@/hooks/useToast";

interface FormState {
  unitId: string;
  tenantEmail: string;
  tenantFullName: string;
  startDate: string;
  endDate: string;
  rentAmount: string;
  rentDueDay: string;
  depositAmount: string;
  lateFeesEnabled: boolean;
  lateFeeType: "FLAT" | "PERCENT";
  lateFeeAmount: string;
  gracePeriodDays: string;
}

const EMPTY_FORM: FormState = {
  unitId: "",
  tenantEmail: "",
  tenantFullName: "",
  startDate: "",
  endDate: "",
  rentAmount: "",
  rentDueDay: "1",
  depositAmount: "",
  lateFeesEnabled: true,
  lateFeeType: "FLAT",
  lateFeeAmount: "50",
  gracePeriodDays: "5",
};

export default function CreateLease() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToast();

  const [properties, setProperties] = useState<Property[]>([]);
  const [unitsByProperty, setUnitsByProperty] = useState<Unit[]>([]);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const preselectedUnitId = searchParams.get("unitId");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const { properties: allProperties } = await listProperties();
        if (cancelled) return;
        setProperties(allProperties);

        const unitLists = await Promise.all(
          allProperties.map((p) => listUnits(p.id).then((r) => r.units)),
        );
        if (cancelled) return;
        const allUnits = unitLists.flat();
        setUnitsByProperty(allUnits);

        if (preselectedUnitId) {
          setForm((f) => ({ ...f, unitId: preselectedUnitId }));
        } else if (allUnits.length > 0) {
          setForm((f) => ({ ...f, unitId: allUnits[0].id }));
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load properties and units.");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [preselectedUnitId, toast]);

  const selectedUnit = unitsByProperty.find((u) => u.id === form.unitId);
  const selectedProperty = selectedUnit
    ? properties.find((p) => p.id === selectedUnit.propertyId)
    : undefined;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.unitId || !form.tenantEmail || !form.tenantFullName) {
      setError("Unit, tenant name, and tenant email are required.");
      return;
    }
    if (!form.startDate || !form.endDate) {
      setError("Start and end dates are required.");
      return;
    }
    if (new Date(form.endDate) <= new Date(form.startDate)) {
      setError("End date must be after the start date.");
      return;
    }

    setIsSaving(true);
    try {
      const { lease } = await createLease({
        unitId: form.unitId,
        tenantEmail: form.tenantEmail,
        tenantFullName: form.tenantFullName,
        startDate: form.startDate,
        endDate: form.endDate,
        rentAmount: Number(form.rentAmount),
        rentDueDay: Number(form.rentDueDay),
        depositAmount: form.depositAmount ? Number(form.depositAmount) : undefined,
        lateFeeType: form.lateFeesEnabled ? form.lateFeeType : "NONE",
        lateFeeAmount:
          form.lateFeesEnabled && form.lateFeeAmount
            ? Number(form.lateFeeAmount)
            : undefined,
        gracePeriodDays: form.lateFeesEnabled ? Number(form.gracePeriodDays) : 0,
      });
      toast.success("Lease created — the tenant has been invited.");
      navigate(`/leases/${lease.id}`);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Something went wrong creating this lease.");
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[760px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <nav className="flex items-center gap-2 text-[13px]">
          <Link to="/leases" className="text-primary font-semibold hover:underline">
            Leases
          </Link>
          <span className="text-outline-variant">/</span>
          <span className="text-surface-on-surface-variant">Create Lease</span>
        </nav>
        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          <Link
            to="/leases"
            className="h-10 px-4 rounded-lg border border-outline-variant text-primary text-[13px] font-semibold flex items-center hover:bg-surface-container transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            form="create-lease-form"
            disabled={isSaving}
            className="h-10 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
          >
            {isSaving ? "Creating..." : "Create Lease"}
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-8">
        <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-3 flex items-center gap-2.5 mb-6">
          <Info size={18} className="text-secondary shrink-0" />
          <span className="text-[13px] text-primary font-medium">
            An email invite will be sent to the tenant once this lease is created.
          </span>
        </div>

        {error && (
          <div className="bg-error-red/10 border border-error-red/20 text-error-red text-[13px] rounded-lg p-3 mb-6">
            {error}
          </div>
        )}

        <form id="create-lease-form" onSubmit={handleSubmit} className="space-y-8">
          {/* Unit */}
          <section className="space-y-3">
            <h3 className="text-[12px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
              Unit
            </h3>
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-on-surface">
                Select Unit
              </label>
              <select
                value={form.unitId}
                onChange={(e) => update("unitId", e.target.value)}
                className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              >
                <option value="">Select a unit...</option>
                {unitsByProperty.map((u) => {
                  const prop = properties.find((p) => p.id === u.propertyId);
                  return (
                    <option key={u.id} value={u.id}>
                      Unit {u.unitNumber} · {prop?.name ?? "Property"}
                    </option>
                  );
                })}
              </select>
              {selectedUnit && (
                <div className="bg-gray-bg-alt rounded-lg py-2.5 px-3.5 border border-outline-variant/40 text-[13px] text-surface-on-surface-variant">
                  {selectedUnit.bedrooms} bed / {selectedUnit.bathrooms} bath ·{" "}
                  {selectedUnit.sqft ?? "—"} sq ft · Base rent{" "}
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(selectedUnit.baseRent)}
                  /mo{selectedProperty ? ` · ${selectedProperty.name}` : ""}
                </div>
              )}
            </div>
          </section>

          {/* Tenant */}
          <section className="space-y-3">
            <h3 className="text-[12px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
              Tenant
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Tenant Name
                </label>
                <input
                  value={form.tenantFullName}
                  onChange={(e) => update("tenantFullName", e.target.value)}
                  placeholder="Full name"
                  className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Tenant Email
                </label>
                <input
                  type="email"
                  value={form.tenantEmail}
                  onChange={(e) => update("tenantEmail", e.target.value)}
                  placeholder="email@example.com"
                  className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
            </div>
          </section>

          {/* Lease terms */}
          <section className="space-y-3">
            <h3 className="text-[12px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
              Lease Terms
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Start Date
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => update("startDate", e.target.value)}
                  className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  End Date
                </label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => update("endDate", e.target.value)}
                  className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Rent Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-surface-variant">
                    $
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={form.rentAmount}
                    onChange={(e) => update("rentAmount", e.target.value)}
                    className="w-full bg-white border border-outline-variant rounded-lg pl-7 pr-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Rent Due Day
                </label>
                <select
                  value={form.rentDueDay}
                  onChange={(e) => update("rentDueDay", e.target.value)}
                  className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                >
                  {[1, 5, 10, 15, 20, 25].map((d) => (
                    <option key={d} value={d}>
                      {d}
                      {d === 1 ? "st" : "th"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-[13px] font-semibold text-on-surface">
                  Security Deposit
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-surface-variant">
                    $
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={form.depositAmount}
                    onChange={(e) => update("depositAmount", e.target.value)}
                    className="w-full bg-white border border-outline-variant rounded-lg pl-7 pr-3 py-2.5 text-[14px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Late fees */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[12px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                Late Fees
              </h3>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.lateFeesEnabled}
                  onChange={(e) => update("lateFeesEnabled", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-outline-variant rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
            {form.lateFeesEnabled && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-bg-alt rounded-xl border border-outline-variant/40">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-surface-on-surface-variant">
                    Fee Type
                  </label>
                  <div className="flex bg-white p-1 rounded-lg border border-outline-variant">
                    <button
                      type="button"
                      onClick={() => update("lateFeeType", "FLAT")}
                      className={`flex-1 py-1 text-[12px] font-semibold rounded transition-colors ${
                        form.lateFeeType === "FLAT"
                          ? "bg-primary text-on-primary"
                          : "text-surface-on-surface-variant"
                      }`}
                    >
                      Flat
                    </button>
                    <button
                      type="button"
                      onClick={() => update("lateFeeType", "PERCENT")}
                      className={`flex-1 py-1 text-[12px] font-semibold rounded transition-colors ${
                        form.lateFeeType === "PERCENT"
                          ? "bg-primary text-on-primary"
                          : "text-surface-on-surface-variant"
                      }`}
                    >
                      %
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-surface-on-surface-variant">
                    Amount
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.lateFeeAmount}
                    onChange={(e) => update("lateFeeAmount", e.target.value)}
                    className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2 text-[13px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-surface-on-surface-variant">
                    Grace Period (days)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.gracePeriodDays}
                    onChange={(e) => update("gracePeriodDays", e.target.value)}
                    className="w-full bg-white border border-outline-variant rounded-lg px-3 py-2 text-[13px] focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Mobile sticky submit */}
          <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-outline-variant p-4 flex gap-3 z-30">
            <Link
              to="/leases"
              className="flex-1 h-11 rounded-lg border border-outline-variant text-primary text-[13px] font-semibold flex items-center justify-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 h-11 rounded-lg bg-primary text-on-primary text-[13px] font-semibold disabled:opacity-60"
            >
              {isSaving ? "Creating..." : "Create Lease"}
            </button>
          </div>
          <div className="h-16 sm:hidden" />
        </form>
      </div>
    </div>
  );
}
