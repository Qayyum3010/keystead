import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Clock, CheckCircle2, XCircle } from "lucide-react";
import {
  listApplications,
  type RentalApplication,
  type ApplicationStatus,
} from "@/lib/api/applications";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

type FilterTab = "All" | ApplicationStatus;
const FILTER_TABS: FilterTab[] = ["All", "PENDING", "APPROVED", "REJECTED"];

// error-red matches the codebase's dominant convention for destructive/
// rejected states (see MaintenanceQueue's PRIORITY_STYLES) — using it here
// instead of the Material `error` token used in a couple of earlier
// sessions' files, per the 7.48.1 QA pass finding.
const STATUS_STYLES: Record<ApplicationStatus, string> = {
  PENDING: "bg-warning-amber/10 text-warning-amber",
  APPROVED: "bg-success/10 text-success",
  REJECTED: "bg-error-red/10 text-error-red",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ApplicationsDashboard() {
  const toast = useToast();
  const [applications, setApplications] = useState<RentalApplication[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<FilterTab>("All");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      try {
        const { applications: list } = await listApplications({
          status: tab === "All" ? undefined : tab,
        });
        if (!cancelled) setApplications(list);
      } catch {
        if (!cancelled) toast.error("Couldn't load applications.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const counts = {
    pending: applications?.filter((a) => a.status === "PENDING").length ?? 0,
    approved: applications?.filter((a) => a.status === "APPROVED").length ?? 0,
    rejected: applications?.filter((a) => a.status === "REJECTED").length ?? 0,
  };

  return (
    <div className="max-w-[1100px] mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-6">
        Applications
      </h1>

      {/* Stat cards — stack to 1-col on mobile, 3-col from sm: up */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-label-md text-surface-on-surface-variant">Pending</span>
            <Clock className="text-warning-amber" size={18} />
          </div>
          <p className="text-[26px] font-bold text-primary">{counts.pending}</p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-label-md text-surface-on-surface-variant">
              Approved
            </span>
            <CheckCircle2 className="text-success" size={18} />
          </div>
          <p className="text-[26px] font-bold text-primary">{counts.approved}</p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-label-md text-surface-on-surface-variant">
              Rejected
            </span>
            <XCircle className="text-error-red" size={18} />
          </div>
          <p className="text-[26px] font-bold text-primary">{counts.rejected}</p>
        </div>
      </div>

      {/* Filter pills — horizontal scroll on mobile if it overflows */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {FILTER_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-10 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${
              tab === t
                ? "bg-primary text-on-primary"
                : "border border-outline-variant text-surface-on-surface-variant hover:bg-surface-container"
            }`}
          >
            {t === "All" ? "All" : t.charAt(0) + t.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      ) : !applications || applications.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
          <FileText className="text-outline-variant mx-auto mb-3" size={28} />
          <p className="text-body-sm text-surface-on-surface-variant">
            No applications found.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop: table. Mobile/tablet: stacked cards (7.45.3). */}
          <div className="hidden md:block bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-outline-variant text-left text-surface-on-surface-variant">
                  <th className="px-5 py-3 font-semibold">Applicant</th>
                  <th className="px-5 py-3 font-semibold">Unit</th>
                  <th className="px-5 py-3 font-semibold">Submitted</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-outline-variant last:border-0"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        to={`/applications/${app.id}`}
                        className="font-semibold text-on-surface hover:text-primary"
                      >
                        {app.applicantName}
                      </Link>
                      <div className="text-[11px] text-surface-on-surface-variant">
                        {app.applicantEmail}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      {app.unit.property.name} — Unit {app.unit.unitNumber}
                    </td>
                    <td className="px-5 py-3.5 text-surface-on-surface-variant">
                      {formatDate(app.createdAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_STYLES[app.status]}`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {applications.map((app) => (
              <Link
                key={app.id}
                to={`/applications/${app.id}`}
                className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-[14px] text-on-surface">
                    {app.applicantName}
                  </p>
                  <span
                    className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_STYLES[app.status]}`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="text-[12px] text-surface-on-surface-variant">
                  {app.unit.property.name} — Unit {app.unit.unitNumber}
                </p>
                <p className="text-[11px] text-surface-on-surface-variant mt-1">
                  {formatDate(app.createdAt)}
                </p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
