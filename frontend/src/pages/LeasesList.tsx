import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { listLeases, type Lease, type LeaseStatus } from "@/lib/api/leases";
import { listProperties, type Property } from "@/lib/api/properties";
import { listTenants, type Tenant } from "@/lib/api/tenants";
import { useToast } from "@/hooks/useToast";

type FilterTab = "ALL" | LeaseStatus;

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const STATUS_STYLES: Record<LeaseStatus, string> = {
  ACTIVE: "bg-success/10 text-success",
  EXPIRED: "border border-outline-variant text-surface-on-surface-variant",
  TERMINATED: "bg-error-red/10 text-error-red",
};

export default function LeasesList() {
  const toast = useToast();
  const [leases, setLeases] = useState<Lease[] | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<FilterTab>("ALL");
  const [propertyFilter, setPropertyFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [
          { leases: allLeases },
          { properties: allProperties },
          { tenants: allTenants },
        ] = await Promise.all([listLeases(), listProperties(), listTenants()]);
        if (!cancelled) {
          setLeases(allLeases);
          setProperties(allProperties);
          setTenants(allTenants);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load leases.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const tenantByLeaseId = useMemo(() => {
    const map = new Map<string, Tenant>();
    tenants.forEach((t) => map.set(t.leaseId, t));
    return map;
  }, [tenants]);

  const propertyById = useMemo(() => {
    const map = new Map<string, Property>();
    properties.forEach((p) => map.set(p.id, p));
    return map;
  }, [properties]);

  const filtered = (leases ?? []).filter((lease) => {
    if (filterTab !== "ALL" && lease.status !== filterTab) return false;
    const tenant = tenantByLeaseId.get(lease.id);
    const property = tenant ? propertyById.get(tenant.unit.property.id) : undefined;
    if (propertyFilter !== "all" && property?.id !== propertyFilter) return false;
    if (search && !tenant?.fullName.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Leases</h1>
        <Link
          to="/leases/new"
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all"
        >
          <Plus size={16} />
          Create Lease
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1 bg-surface-container-lowest p-1 rounded-full border border-outline-variant w-fit overflow-x-auto">
          {(["ALL", "ACTIVE", "EXPIRED", "TERMINATED"] as FilterTab[]).map((t) => (
            <button
              key={t}
              onClick={() => setFilterTab(t)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                filterTab === t
                  ? "bg-primary text-on-primary"
                  : "text-surface-on-surface-variant hover:bg-surface-container"
              }`}
            >
              {t === "ALL" ? "All" : t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <select
            value={propertyFilter}
            onChange={(e) => setPropertyFilter(e.target.value)}
            className="bg-surface-container-lowest border border-outline-variant text-[13px] rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none min-w-[160px]"
          >
            <option value="all">All Properties</option>
            {properties.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-surface-variant"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by tenant name..."
              className="w-full sm:w-56 bg-surface-container-lowest border border-outline-variant text-[13px] rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 bg-surface-container rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 text-center">
          <p className="text-body-sm text-surface-on-surface-variant">No leases found.</p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3">Tenant</th>
                  <th className="px-4 py-3">Unit / Property</th>
                  <th className="px-4 py-3">Rent</th>
                  <th className="px-4 py-3">Term</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filtered.map((lease) => {
                  const t = tenantByLeaseId.get(lease.id);
                  return (
                    <tr
                      key={lease.id}
                      className="hover:bg-surface-container-low cursor-pointer transition-colors"
                      onClick={() => (window.location.href = `/leases/${lease.id}`)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-[11px] font-bold">
                            {(t?.fullName ?? "T")
                              .split(" ")
                              .map((p) => p[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <span className="font-semibold text-on-surface text-[14px]">
                            {t?.fullName ?? "Tenant"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[13px] text-surface-on-surface-variant">
                        {t ? `${t.unit.unitNumber} · ${t.unit.property.name}` : "—"}
                      </td>
                      <td className="px-4 py-3 text-[13px] font-medium">
                        {formatCurrency(lease.rentAmount)}/mo
                      </td>
                      <td className="px-4 py-3 text-[13px] text-surface-on-surface-variant">
                        {formatDate(lease.startDate)} – {formatDate(lease.endDate)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[lease.status]}`}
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
          <div className="md:hidden space-y-3">
            {filtered.map((lease) => {
              const t = tenantByLeaseId.get(lease.id);
              return (
                <Link
                  key={lease.id}
                  to={`/leases/${lease.id}`}
                  className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-semibold text-on-surface">
                      {t?.fullName ?? "Tenant"}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[lease.status]}`}
                    >
                      {lease.status}
                    </span>
                  </div>
                  <p className="text-[13px] text-surface-on-surface-variant">
                    {t ? `${t.unit.unitNumber} · ${t.unit.property.name}` : "—"}
                  </p>
                  <p className="text-[13px] text-surface-on-surface-variant mt-0.5">
                    {formatCurrency(lease.rentAmount)}/mo · {formatDate(lease.startDate)}{" "}
                    – {formatDate(lease.endDate)}
                  </p>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
