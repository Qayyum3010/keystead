import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DollarSign, FileText, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";
import { getTenantDashboard, type TenantDashboardData } from "@/lib/api/dashboard";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TenantDashboard() {
  const toast = useToast();
  const [data, setData] = useState<TenantDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await getTenantDashboard();
        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) toast.error("Couldn't load your dashboard — try refreshing.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-[900px] mx-auto space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    );
  }

  const lease = data?.lease;

  return (
    <div className="max-w-[900px] mx-auto">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-6">
        Welcome back
      </h1>

      {/* Desktop: 2-col grid. Mobile: full-width stacked. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Balance card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-md text-surface-on-surface-variant">
              Balance due
            </span>
            <DollarSign
              className={data && data.balance > 0 ? "text-error-red" : "text-success"}
              size={18}
            />
          </div>
          <p className="text-[28px] font-bold text-primary leading-none">
            {formatCurrency(data?.balance ?? 0)}
          </p>
          <p className="text-[12px] text-surface-on-surface-variant mt-2">
            {data && data.balance > 0 ? "Payment needed" : "You're all paid up"}
          </p>
          <Link
            to="/portal/payments/pay"
            className="mt-4 inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors"
          >
            Make a payment <ArrowRight size={14} />
          </Link>
        </div>

        {/* Lease summary card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-md text-surface-on-surface-variant">
              Current lease
            </span>
            <FileText className="text-secondary" size={18} />
          </div>
          {lease ? (
            <>
              <p className="text-[15px] font-bold text-on-surface">
                {lease.unit.property.name} — Unit {lease.unit.unitNumber}
              </p>
              <p className="text-[12px] text-surface-on-surface-variant mt-1">
                {formatDate(lease.startDate)} – {formatDate(lease.endDate)}
              </p>
              <p className="text-[12px] text-surface-on-surface-variant mt-0.5">
                {formatCurrency(lease.rentAmount)}/mo
              </p>
              <Link
                to="/portal/lease"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-secondary hover:text-primary"
              >
                View lease details <ArrowRight size={14} />
              </Link>
            </>
          ) : (
            <p className="text-body-sm text-surface-on-surface-variant">
              No active lease on file.
            </p>
          )}
        </div>
      </div>

      {/* Maintenance card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-label-md text-surface-on-surface-variant">
            Maintenance
          </span>
          <Wrench className="text-warning-amber" size={18} />
        </div>
        <p className="text-[26px] font-bold text-primary leading-none">
          {data?.openTickets ?? 0}
        </p>
        <p className="text-[12px] text-surface-on-surface-variant mt-1.5">
          {data && data.openTickets > 0 ? "open ticket(s)" : "No open tickets"}
        </p>
        <Link
          to="/portal/maintenance/new"
          className="mt-4 inline-flex items-center gap-1.5 h-11 px-4 rounded-lg border border-outline-variant font-semibold text-[13px] hover:bg-surface-container transition-colors"
        >
          Submit a request
        </Link>
      </div>

      {/* Recent activity — derived from available fields.
          TODO: replace with a real /dashboard/tenant/activity feed once
          that endpoint exists; there's no activity-log data source yet. */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-outline-variant">
          <h2 className="text-[15px] font-bold text-primary">Recent activity</h2>
        </div>
        <div className="divide-y divide-outline-variant">
          {lease && (
            <div className="flex items-center gap-3 px-5 py-3.5">
              <CheckCircle2 className="text-success shrink-0" size={16} />
              <p className="text-[13px] text-on-surface">
                Lease active through {formatDate(lease.endDate)}
              </p>
            </div>
          )}
          <div className="flex items-center gap-3 px-5 py-3.5">
            <CheckCircle2
              className={
                data && data.balance === 0
                  ? "text-success shrink-0"
                  : "text-warning-amber shrink-0"
              }
              size={16}
            />
            <p className="text-[13px] text-on-surface">
              {data && data.balance === 0
                ? "No outstanding balance"
                : `${formatCurrency(data?.balance ?? 0)} outstanding`}
            </p>
          </div>
          {!lease && data?.openTickets === 0 && (
            <div className="px-5 py-6 text-center text-body-sm text-surface-on-surface-variant">
              Nothing new to show yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
