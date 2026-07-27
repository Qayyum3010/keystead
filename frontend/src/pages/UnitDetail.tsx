import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Bed, Bath, Ruler, DollarSign, Pencil } from "lucide-react";
import { getUnit, type Unit } from "@/lib/api/units";
import { listProperties, type Property } from "@/lib/api/properties";
import { listLeases, type Lease } from "@/lib/api/leases";
import { listTenants, type Tenant } from "@/lib/api/tenants";
import { useToast } from "@/hooks/useToast";

type Tab = "leaseHistory" | "maintenanceHistory";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const UNIT_STATUS_STYLES: Record<Unit["status"], string> = {
  VACANT: "bg-surface-container text-surface-on-surface-variant",
  OCCUPIED: "bg-success/10 text-success",
  MAINTENANCE: "bg-warning-amber/10 text-warning-amber",
};

const LEASE_STATUS_STYLES: Record<Lease["status"], string> = {
  ACTIVE: "bg-success/10 text-success",
  EXPIRED: "border border-outline-variant text-surface-on-surface-variant",
  TERMINATED: "bg-error-red/10 text-error-red",
};

export default function UnitDetail() {
  const { id } = useParams();
  const toast = useToast();
  const [unit, setUnit] = useState<Unit | null>(null);
  const [property, setProperty] = useState<Property | null>(null);
  const [leases, setLeases] = useState<Lease[] | null>(null);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("leaseHistory");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    async function load() {
      try {
        const { unit: fetchedUnit } = await getUnit(id!);
        if (cancelled) return;
        setUnit(fetchedUnit);

        const [{ properties }, { leases: unitLeases }] = await Promise.all([
          listProperties(),
          listLeases({ unitId: id! }),
        ]);
        if (cancelled) return;
        setProperty(properties.find((p) => p.id === fetchedUnit.propertyId) ?? null);
        setLeases(unitLeases);

        const { tenants: propertyTenants } = await listTenants({
          propertyId: fetchedUnit.propertyId,
        });
        if (!cancelled) setTenants(propertyTenants);
      } catch {
        if (!cancelled) toast.error("Couldn't load this unit.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id, toast]);

  if (isLoading || !unit) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6 animate-pulse max-w-[1280px] mx-auto">
        <div className="h-6 w-48 bg-surface-container rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 h-64 bg-surface-container rounded-xl" />
          <div className="lg:col-span-5 h-64 bg-surface-container rounded-xl" />
        </div>
      </div>
    );
  }

  const activeLease = leases?.find((l) => l.status === "ACTIVE") ?? null;
  const activeTenant = activeLease
    ? tenants.find((t) => t.leaseId === activeLease.id)
    : undefined;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px] text-surface-on-surface-variant mb-4 flex-wrap">
        <Link to="/properties" className="hover:text-primary transition-colors">
          Properties
        </Link>
        <ChevronRight size={14} />
        {property ? (
          <Link
            to={`/properties/${property.id}`}
            className="hover:text-primary transition-colors truncate max-w-[160px]"
          >
            {property.name}
          </Link>
        ) : (
          <span className="text-surface-on-surface-variant">Property</span>
        )}
        <ChevronRight size={14} />
        <span className="text-primary font-semibold">Unit {unit.unitNumber}</span>
      </nav>

      {/* Page header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="text-[22px] md:text-[28px] font-bold text-primary">
            Unit {unit.unitNumber}
          </h1>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold ${UNIT_STATUS_STYLES[unit.status]}`}
          >
            {unit.status}
          </span>
        </div>
        <Link
          to={`/properties/${unit.propertyId}`}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-primary text-primary text-[13px] font-semibold hover:bg-primary/5 transition-colors"
        >
          <Pencil size={15} />
          Edit
        </Link>
      </div>

      {/* 55/45 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Current Lease card */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-primary">Current Lease</h3>
              {activeLease && (
                <Link
                  to={`/leases/${activeLease.id}`}
                  className="text-[13px] font-semibold text-secondary hover:text-primary transition-colors"
                >
                  View Full Lease
                </Link>
              )}
            </div>

            {!activeLease ? (
              <div className="text-center py-6">
                <p className="text-body-sm text-surface-on-surface-variant mb-3">
                  This unit doesn&apos;t have an active lease.
                </p>
                <Link
                  to={`/leases/new?unitId=${unit.id}`}
                  className="inline-flex items-center h-9 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 transition-opacity"
                >
                  Create Lease
                </Link>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-secondary/15 text-secondary flex items-center justify-center font-bold">
                    {(activeTenant?.fullName ?? "T")
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface">
                      {activeTenant?.fullName ?? "Tenant"}
                    </p>
                    {activeTenant && (
                      <p className="text-[13px] text-surface-on-surface-variant">
                        {activeTenant.email}
                        {activeTenant.phone ? ` · ${activeTenant.phone}` : ""}
                      </p>
                    )}
                  </div>
                </div>
                <hr className="border-outline-variant mb-4" />
                <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                  <div>
                    <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-1">
                      Monthly Rent
                    </p>
                    <p className="text-[18px] font-bold text-primary">
                      {formatCurrency(activeLease.rentAmount)}
                    </p>
                    <p className="text-[12px] text-surface-on-surface-variant">
                      Due on the {activeLease.rentDueDay}
                      {activeLease.rentDueDay === 1 ? "st" : "th"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-1">
                      Lease Term
                    </p>
                    <p className="text-[14px] font-semibold text-primary">
                      {formatDate(activeLease.startDate)} –{" "}
                      {formatDate(activeLease.endDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-1">
                      Security Deposit
                    </p>
                    <p className="text-[14px] font-semibold text-primary">
                      {activeLease.depositAmount != null
                        ? formatCurrency(activeLease.depositAmount)
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-1">
                      Status
                    </p>
                    <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-success/10 text-success">
                      ACTIVE
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Unit Specs card */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-4 md:p-6">
            <h3 className="text-[16px] font-bold text-primary mb-4">Unit Specs</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-surface-container-low rounded-lg p-3 text-center border border-outline-variant/50">
                <Bed className="mx-auto text-secondary mb-1.5" size={18} />
                <p className="text-[11px] text-surface-on-surface-variant">Bedrooms</p>
                <p className="text-[16px] font-bold text-primary">{unit.bedrooms}</p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 text-center border border-outline-variant/50">
                <Bath className="mx-auto text-secondary mb-1.5" size={18} />
                <p className="text-[11px] text-surface-on-surface-variant">Bathrooms</p>
                <p className="text-[16px] font-bold text-primary">{unit.bathrooms}</p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 text-center border border-outline-variant/50">
                <Ruler className="mx-auto text-secondary mb-1.5" size={18} />
                <p className="text-[11px] text-surface-on-surface-variant">Sq Ft</p>
                <p className="text-[16px] font-bold text-primary">{unit.sqft ?? "—"}</p>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3 text-center border border-outline-variant/50">
                <DollarSign className="mx-auto text-secondary mb-1.5" size={18} />
                <p className="text-[11px] text-surface-on-surface-variant">Base Rent</p>
                <p className="text-[16px] font-bold text-primary">
                  {formatCurrency(unit.baseRent)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column — Quick Info */}
        <div className="lg:col-span-5">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-4 md:p-6">
            <h3 className="text-[16px] font-bold text-primary mb-4">Quick Info</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[13px] text-surface-on-surface-variant">
                  Current Status
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${UNIT_STATUS_STYLES[unit.status]}`}
                >
                  {unit.status}
                </span>
              </div>
              <hr className="border-outline-variant" />
              <div className="flex justify-between items-center">
                <span className="text-[13px] text-surface-on-surface-variant">
                  Property
                </span>
                {property ? (
                  <Link
                    to={`/properties/${property.id}`}
                    className="text-[13px] font-semibold text-secondary hover:underline truncate max-w-[160px]"
                  >
                    {property.name}
                  </Link>
                ) : (
                  <span className="text-[13px] text-surface-on-surface-variant">—</span>
                )}
              </div>
              <hr className="border-outline-variant" />
              <div className="flex justify-between items-center">
                <span className="text-[13px] text-surface-on-surface-variant">
                  Added On
                </span>
                <span className="text-[13px] font-medium text-primary">
                  {formatDate(unit.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
        <div className="flex border-b border-outline-variant overflow-x-auto">
          <button
            onClick={() => setTab("leaseHistory")}
            className={`px-5 py-3 text-[14px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
              tab === "leaseHistory"
                ? "text-primary border-primary"
                : "text-surface-on-surface-variant border-transparent hover:text-primary"
            }`}
          >
            Lease History
          </button>
          <button
            onClick={() => setTab("maintenanceHistory")}
            className={`px-5 py-3 text-[14px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
              tab === "maintenanceHistory"
                ? "text-primary border-primary"
                : "text-surface-on-surface-variant border-transparent hover:text-primary"
            }`}
          >
            Maintenance History
          </button>
        </div>

        {tab === "leaseHistory" && (
          <>
            {!leases || leases.length === 0 ? (
              <p className="text-body-sm text-surface-on-surface-variant text-center py-8">
                No leases on this unit yet.
              </p>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                      <tr>
                        <th className="px-5 py-3">Tenant</th>
                        <th className="px-5 py-3">Dates</th>
                        <th className="px-5 py-3">Rent</th>
                        <th className="px-5 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                      {leases.map((lease) => {
                        const t = tenants.find((tn) => tn.leaseId === lease.id);
                        return (
                          <tr
                            key={lease.id}
                            className="hover:bg-surface-container-low cursor-pointer transition-colors"
                            onClick={() => (window.location.href = `/leases/${lease.id}`)}
                          >
                            <td className="px-5 py-3 font-medium text-on-surface">
                              {t?.fullName ?? "Tenant"}
                            </td>
                            <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                              {formatDate(lease.startDate)} – {formatDate(lease.endDate)}
                            </td>
                            <td className="px-5 py-3 text-[13px] font-medium text-primary">
                              {formatCurrency(lease.rentAmount)}/mo
                            </td>
                            <td className="px-5 py-3 text-right">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${LEASE_STATUS_STYLES[lease.status]}`}
                              >
                                {lease.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile stacked cards */}
                <div className="md:hidden divide-y divide-outline-variant">
                  {leases.map((lease) => {
                    const t = tenants.find((tn) => tn.leaseId === lease.id);
                    return (
                      <Link
                        key={lease.id}
                        to={`/leases/${lease.id}`}
                        className="block p-4"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-semibold text-on-surface">
                            {t?.fullName ?? "Tenant"}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${LEASE_STATUS_STYLES[lease.status]}`}
                          >
                            {lease.status}
                          </span>
                        </div>
                        <p className="text-[13px] text-surface-on-surface-variant">
                          {formatDate(lease.startDate)} – {formatDate(lease.endDate)} ·{" "}
                          {formatCurrency(lease.rentAmount)}/mo
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}

        {tab === "maintenanceHistory" && (
          <div className="text-center py-8 px-4">
            <p className="text-body-sm text-surface-on-surface-variant">
              Maintenance history isn&apos;t wired up yet — it lands with the Maintenance
              Queue screens later in Phase 7.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
