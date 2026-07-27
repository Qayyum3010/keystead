import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  listMaintenanceRequests,
  type MaintenanceRequest,
  type MaintenanceStatus,
} from "@/lib/api/maintenance";
import { listProperties, type Property } from "@/lib/api/properties";
import { useToast } from "@/hooks/useToast";

type FilterTab = "All" | MaintenanceStatus;

const PRIORITY_STYLES: Record<string, string> = {
  URGENT: "bg-error-red/10 text-error-red",
  HIGH: "bg-warning-amber/10 text-warning-amber",
  MEDIUM: "bg-warning-amber/10 text-warning-amber",
  LOW: "bg-surface-container text-surface-on-surface-variant",
};

const STATUS_STYLES: Record<MaintenanceStatus, string> = {
  OPEN: "border border-outline-variant text-surface-on-surface-variant",
  IN_PROGRESS: "bg-secondary/10 text-secondary border border-secondary/20",
  RESOLVED: "bg-success/10 text-success",
  CLOSED: "bg-surface-container text-surface-on-surface-variant",
};

const STATUS_LABELS: Record<MaintenanceStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function MaintenanceQueue() {
  const toast = useToast();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState<MaintenanceRequest[] | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusTab, setStatusTab] = useState<FilterTab>("All");
  const [propertyFilter, setPropertyFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const [{ maintenanceRequests }, { properties: allProperties }] =
          await Promise.all([
            listMaintenanceRequests({
              propertyId: propertyFilter === "all" ? undefined : propertyFilter,
              status: statusTab === "All" ? undefined : statusTab,
              priority:
                priorityFilter === "all"
                  ? undefined
                  : (priorityFilter.toUpperCase() as MaintenanceRequest["priority"]),
            }),
            listProperties(),
          ]);
        if (!cancelled) {
          setTickets(maintenanceRequests);
          setProperties(allProperties);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load maintenance requests.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusTab, propertyFilter, priorityFilter]);

  const openCount = (tickets ?? []).filter((t) => t.status === "OPEN").length;
  const inProgressCount = (tickets ?? []).filter(
    (t) => t.status === "IN_PROGRESS",
  ).length;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Maintenance</h1>
        <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all">
          <Plus size={16} />
          <span className="hidden xs:inline">New Request</span>
        </button>
      </div>

      {/* Filter toolbar — horizontally scrollable on mobile so it never wraps awkwardly */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
        <select
          value={propertyFilter}
          onChange={(e) => setPropertyFilter(e.target.value)}
          className="shrink-0 bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-lg text-[13px] font-medium focus:ring-2 focus:ring-primary focus:border-primary outline-none"
        >
          <option value="all">All Properties</option>
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="shrink-0 bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-lg text-[13px] font-medium focus:ring-2 focus:ring-primary focus:border-primary outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="urgent">Urgent</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <div className="shrink-0 flex bg-surface-container-low rounded-full p-1 border border-outline-variant/50">
          {(["All", "OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"] as FilterTab[]).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setStatusTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                  statusTab === tab
                    ? "bg-primary text-on-primary"
                    : "text-surface-on-surface-variant hover:text-primary"
                }`}
              >
                {tab === "All" ? "All" : STATUS_LABELS[tab]}
              </button>
            ),
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse mb-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-surface-container rounded-xl" />
          ))}
        </div>
      ) : (tickets ?? []).length === 0 ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 text-center mb-6">
          <p className="text-body-sm text-surface-on-surface-variant">
            No maintenance requests found.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden mb-6">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                <tr>
                  <th className="px-5 py-3">Title</th>
                  <th className="px-5 py-3">Unit / Property</th>
                  <th className="px-5 py-3">Tenant</th>
                  <th className="px-5 py-3">Priority</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {(tickets ?? []).map((t) => (
                  <tr
                    key={t.id}
                    onClick={() => navigate(`/maintenance/${t.id}`)}
                    className="hover:bg-surface-container-low cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-primary">
                          {t.title}
                        </span>
                        {t._count.photos > 0 && (
                          <span className="flex items-center gap-1 bg-surface-container px-1.5 py-0.5 rounded text-[10px] font-bold text-surface-on-surface-variant">
                            {t._count.photos}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                      {t.unit.property.name} · {t.unit.unitNumber}
                    </td>
                    <td className="px-5 py-3 text-[13px]">{t.tenant.fullName}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${PRIORITY_STYLES[t.priority]}`}
                      >
                        {t.priority.charAt(0) + t.priority.slice(1).toLowerCase()}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[t.status]}`}
                      >
                        {STATUS_LABELS[t.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                      {formatDate(t.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards — priority/status badges prominent up top */}
          <div className="md:hidden space-y-3 mb-6">
            {(tickets ?? []).map((t) => (
              <button
                key={t.id}
                onClick={() => navigate(`/maintenance/${t.id}`)}
                className="w-full text-left bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${PRIORITY_STYLES[t.priority]}`}
                  >
                    {t.priority.charAt(0) + t.priority.slice(1).toLowerCase()}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[t.status]}`}
                  >
                    {STATUS_LABELS[t.status]}
                  </span>
                  {t._count.photos > 0 && (
                    <span className="bg-surface-container px-1.5 py-0.5 rounded text-[10px] font-bold text-surface-on-surface-variant">
                      {t._count.photos} photo{t._count.photos > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
                <p className="text-[14px] font-semibold text-primary mb-1">{t.title}</p>
                <p className="text-[13px] text-surface-on-surface-variant">
                  {t.unit.property.name} · {t.unit.unitNumber} · {t.tenant.fullName}
                </p>
                <p className="text-[12px] text-surface-on-surface-variant mt-1">
                  Submitted {formatDate(t.createdAt)}
                </p>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Open Cases
          </p>
          <p className="text-[22px] font-bold text-primary">{openCount}</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            In Progress
          </p>
          <p className="text-[22px] font-bold text-secondary">{inProgressCount}</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Avg Resolution Time
          </p>
          <p className="text-[22px] font-bold text-success">—</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Tenant Satisfaction
          </p>
          <p className="text-[22px] font-bold text-primary">—</p>
        </div>
      </div>
    </div>
  );
}
