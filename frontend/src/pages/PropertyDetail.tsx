import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Building2,
  CheckCircle2,
  DollarSign,
  AlertTriangle,
  Plus,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { listProperties, type Property } from "@/lib/api/properties";
import { listUnits, type Unit } from "@/lib/api/units";
import { getPaymentsSummary, type PaymentsSummary } from "@/lib/api/payments";
import { useToast } from "@/hooks/useToast";

type Tab = "units" | "financials";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

const UNIT_STATUS_STYLES: Record<Unit["status"], string> = {
  VACANT: "bg-surface-container text-surface-on-surface-variant",
  OCCUPIED: "bg-success/10 text-success",
  MAINTENANCE: "bg-warning-amber/10 text-warning-amber",
};

export default function PropertyDetail() {
  const { id } = useParams();
  const toast = useToast();
  const [property, setProperty] = useState<Property | null>(null);
  const [units, setUnits] = useState<Unit[] | null>(null);
  const [summary, setSummary] = useState<PaymentsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("units");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    async function load() {
      try {
        const [{ properties }, { units }] = await Promise.all([
          listProperties(),
          listUnits(id!),
        ]);
        const found = properties.find((p) => p.id === id) ?? null;
        if (!cancelled) {
          setProperty(found);
          setUnits(units);
        }
        const paymentsSummary = await getPaymentsSummary({ propertyId: id });
        if (!cancelled) setSummary(paymentsSummary);
      } catch {
        if (!cancelled) toast.error("Couldn't load this property.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id, toast]);

  if (isLoading || !property) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-[200px] bg-surface-container rounded-xl" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-surface-container rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const occupiedCount = units?.filter((u) => u.status === "OCCUPIED").length ?? 0;
  const occupancyRate =
    units && units.length > 0 ? Math.round((occupiedCount / units.length) * 100) : 0;
  const openTickets = 0; // No property-scoped maintenance-count endpoint exists yet — see Known Issues.
  const exportHref = `${import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000"}/payments/export?propertyId=${property.id}`;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px] text-surface-on-surface-variant mb-4">
        <Link to="/properties" className="hover:text-primary transition-colors">
          Properties
        </Link>
        <ChevronRight size={14} />
        <span className="text-primary font-semibold truncate max-w-[200px]">
          {property.name}
        </span>
      </nav>

      {/* Header banner */}
      <section className="relative h-[180px] md:h-[220px] w-full rounded-xl overflow-hidden mb-6 bg-primary flex items-end">
        <Building2 className="absolute right-6 top-6 text-white/10" size={100} />
        <div className="relative z-10 p-5 md:p-6 flex items-center justify-between w-full">
          <div>
            <h1 className="text-white font-bold text-[22px] md:text-[28px] leading-tight">
              {property.name}
            </h1>
            <p className="flex items-center gap-1.5 text-white/70 text-[13px] mt-1">
              <MapPin size={13} />
              {property.addressLine1}, {property.city}, {property.state}{" "}
              {property.postalCode}
            </p>
          </div>
          <Link
            to={`/properties/${property.id}/edit`}
            className="hidden sm:inline-flex items-center px-4 h-9 rounded-lg bg-white/15 text-white text-[13px] font-semibold hover:bg-white/25 transition-colors backdrop-blur-sm"
          >
            Edit
          </Link>
        </div>
      </section>

      {/* Stat strip — horizontal scroll on mobile */}
      <section className="flex md:grid md:grid-cols-4 gap-4 mb-8 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible pb-1">
        <div className="min-w-[160px] md:min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-label-sm text-surface-on-surface-variant">Units</span>
            <Building2 className="text-primary" size={15} />
          </div>
          <p className="text-[22px] font-bold text-primary">{units?.length ?? 0}</p>
        </div>
        <div className="min-w-[160px] md:min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-label-sm text-surface-on-surface-variant">
              Occupancy
            </span>
            <CheckCircle2 className="text-success" size={15} />
          </div>
          <p className="text-[22px] font-bold text-success">{occupancyRate}%</p>
        </div>
        <div className="min-w-[160px] md:min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-label-sm text-surface-on-surface-variant">
              Collected
            </span>
            <DollarSign className="text-success" size={15} />
          </div>
          <p className="text-[22px] font-bold text-success">
            {formatCurrency(summary?.collected ?? 0)}
          </p>
          <p className="text-[11px] text-surface-on-surface-variant mt-0.5">
            of {formatCurrency(summary?.expected ?? 0)}
          </p>
        </div>
        <div className="min-w-[160px] md:min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-label-sm text-surface-on-surface-variant">
              Open Tickets
            </span>
            <AlertTriangle className="text-warning-amber" size={15} />
          </div>
          <p className="text-[22px] font-bold text-primary">{openTickets}</p>
        </div>
      </section>

      {/* Tabs — scroll pills on mobile */}
      <div className="flex gap-1 border-b border-outline-variant mb-5 overflow-x-auto">
        <button
          onClick={() => setTab("units")}
          className={`px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
            tab === "units"
              ? "text-primary border-primary"
              : "text-surface-on-surface-variant border-transparent hover:text-primary"
          }`}
        >
          Units
        </button>
        <button
          onClick={() => setTab("financials")}
          className={`px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
            tab === "financials"
              ? "text-primary border-primary"
              : "text-surface-on-surface-variant border-transparent hover:text-primary"
          }`}
        >
          Financials
        </button>
      </div>

      {tab === "units" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-[15px] font-bold text-primary">
              {units?.length ?? 0} Units
            </h2>
            <Link
              to={`/units/new?propertyId=${property.id}`}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 transition-opacity"
            >
              <Plus size={15} />
              Add Unit
            </Link>
          </div>

          {!units || units.length === 0 ? (
            <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 text-center">
              <p className="text-body-sm text-surface-on-surface-variant">
                No units added yet.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low text-label-sm text-surface-on-surface-variant">
                    <tr>
                      <th className="px-4 py-3">Unit</th>
                      <th className="px-4 py-3">Beds / Baths</th>
                      <th className="px-4 py-3">Rent</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {units.map((unit) => (
                      <tr
                        key={unit.id}
                        className="hover:bg-surface-container-low cursor-pointer transition-colors"
                        onClick={() => (window.location.href = `/units/${unit.id}`)}
                      >
                        <td className="px-4 py-3 font-semibold text-on-surface">
                          {unit.unitNumber}
                        </td>
                        <td className="px-4 py-3 text-body-sm">
                          {unit.bedrooms} bd / {unit.bathrooms} ba
                        </td>
                        <td className="px-4 py-3 text-body-sm">
                          {formatCurrency(unit.baseRent)}/mo
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${UNIT_STATUS_STYLES[unit.status]}`}
                          >
                            {unit.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile stacked cards */}
              <div className="md:hidden space-y-3">
                {units.map((unit) => (
                  <Link
                    key={unit.id}
                    to={`/units/${unit.id}`}
                    className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-on-surface">
                        Unit {unit.unitNumber}
                      </span>
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${UNIT_STATUS_STYLES[unit.status]}`}
                      >
                        {unit.status}
                      </span>
                    </div>
                    <p className="text-[13px] text-surface-on-surface-variant">
                      {unit.bedrooms} bd / {unit.bathrooms} ba ·{" "}
                      {formatCurrency(unit.baseRent)}/mo
                    </p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {tab === "financials" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
              <span className="text-label-sm text-surface-on-surface-variant">
                Collected
              </span>
              <p className="text-[22px] font-bold text-success mt-1">
                {formatCurrency(summary?.collected ?? 0)}
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
              <span className="text-label-sm text-surface-on-surface-variant">
                Overdue
              </span>
              <p className="text-[22px] font-bold text-error mt-1">
                {formatCurrency(summary?.overdue ?? 0)}
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
              <span className="text-label-sm text-surface-on-surface-variant">
                Expected
              </span>
              <p className="text-[22px] font-bold text-primary mt-1">
                {formatCurrency(summary?.expected ?? 0)}
              </p>
            </div>
          </div>

          {/* No row-level payments endpoint exists yet (only /payments/summary and
              /payments/export CSV) — showing the real summary above rather than
              fabricating individual rows. See Known Issues. */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center">
            <p className="text-body-sm text-surface-on-surface-variant mb-3">
              A line-by-line payment ledger for this property isn't available yet — the
              summary above reflects real data.
            </p>

            <a
              href={exportHref}
              className="text-[13px] font-semibold text-secondary hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              Download full CSV export
              <ArrowRight size={13} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
