import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Wrench } from "lucide-react";
import {
  listMaintenanceRequests,
  type MaintenanceRequest,
  type MaintenanceStatus,
} from "@/lib/api/maintenance";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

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

export default function TenantMaintenanceList() {
  const toast = useToast();
  const [tickets, setTickets] = useState<MaintenanceRequest[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // No propertyId/unitId passed — listMaintenanceRequests already
        // scopes to `tenantId: user.id` server-side when role is TENANT.
        const { maintenanceRequests } = await listMaintenanceRequests();
        if (!cancelled) setTickets(maintenanceRequests);
      } catch {
        if (!cancelled) toast.error("Couldn't load your maintenance requests.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Already mobile-first stacked list — max-width centers it on desktop.
  if (isLoading) {
    return (
      <div className="max-w-[720px] mx-auto space-y-3">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h1 className="text-[22px] font-bold text-primary">Maintenance</h1>
        <Link
          to="/portal/maintenance/new"
          className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all"
        >
          <Plus size={16} />
          New Request
        </Link>
      </div>

      {!tickets || tickets.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
          <Wrench className="text-outline-variant mx-auto mb-3" size={28} />
          <p className="text-body-sm text-surface-on-surface-variant">
            No maintenance requests yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((t) => (
            <Link
              key={t.id}
              to={`/portal/maintenance/${t.id}`}
              className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h2 className="text-[14px] font-bold text-on-surface min-w-0 truncate">
                  {t.title}
                </h2>
                <span
                  className={`shrink-0 text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_STYLES[t.status]}`}
                >
                  {STATUS_LABELS[t.status]}
                </span>
              </div>
              <p className="text-[12px] text-surface-on-surface-variant line-clamp-2 mb-3">
                {t.description}
              </p>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-semibold px-2 py-1 rounded-full ${PRIORITY_STYLES[t.priority]}`}
                >
                  {t.priority}
                </span>
                <span className="text-[11px] text-surface-on-surface-variant">
                  {formatDate(t.createdAt)}
                </span>
                {t._count.photos > 0 && (
                  <span className="text-[11px] text-surface-on-surface-variant">
                    · {t._count.photos} photo{t._count.photos > 1 ? "s" : ""}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
