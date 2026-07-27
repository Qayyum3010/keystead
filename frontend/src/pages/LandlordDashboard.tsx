import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  DollarSign,
  Wrench,
  TrendingUp,
  ArrowRight,
  Clock,
} from "lucide-react";
import { getLandlordDashboard, type LandlordDashboardData } from "@/lib/api/dashboard";
import { useToast } from "@/hooks/useToast";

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

function StatCardSkeleton() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 animate-pulse">
      <div className="h-4 w-24 bg-surface-container rounded mb-4" />
      <div className="h-8 w-20 bg-surface-container rounded" />
    </div>
  );
}

export default function LandlordDashboard() {
  const toast = useToast();
  const [data, setData] = useState<LandlordDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const result = await getLandlordDashboard();
        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) toast.error("Couldn't load your dashboard — try refreshing.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const hasNoProperties = !isLoading && data && data.totalUnits === 0;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h1 className="text-headline-md md:text-[28px] font-bold text-primary tracking-tight">
          Dashboard
        </h1>
        <p className="text-body-sm text-surface-on-surface-variant mt-1">
          A snapshot of everything you're managing right now.
        </p>
      </div>

      {hasNoProperties ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 md:p-14 text-center flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-brand-navy-light flex items-center justify-center mb-5">
            <Building2 className="text-primary" size={26} />
          </div>
          <h2 className="text-[20px] font-bold text-primary mb-2">
            Add your first property
          </h2>
          <p className="text-body-sm text-surface-on-surface-variant max-w-sm mb-6">
            You don't have any properties yet. Add one to start tracking units, rent, and
            maintenance in one place.
          </p>
          <Link
            to="/onboarding"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-primary text-on-primary font-semibold text-[15px] hover:bg-primary-container transition-colors"
          >
            Add a property
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {isLoading || !data ? (
              <>
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
              </>
            ) : (
              <>
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-label-md text-surface-on-surface-variant">
                      Occupancy
                    </span>
                    <TrendingUp className="text-tertiary" size={16} />
                  </div>
                  <p className="text-[26px] font-bold text-primary leading-none">
                    {data.occupancyRate}%
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mt-1.5">
                    {data.occupiedUnits} of {data.totalUnits} units occupied
                  </p>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-label-md text-surface-on-surface-variant">
                      Collected this month
                    </span>
                    <DollarSign className="text-success" size={16} />
                  </div>
                  <p className="text-[26px] font-bold text-primary leading-none">
                    {formatCurrency(data.incomeCollected)}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mt-1.5">
                    of {formatCurrency(data.incomeExpected)} expected
                  </p>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-label-md text-surface-on-surface-variant">
                      Open tickets
                    </span>
                    <Wrench className="text-warning-amber" size={16} />
                  </div>
                  <p className="text-[26px] font-bold text-primary leading-none">
                    {data.openTickets}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mt-1.5">
                    {data.openTickets === 0 ? "All caught up" : "Needs attention"}
                  </p>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-label-md text-surface-on-surface-variant">
                      Total units
                    </span>
                    <Building2 className="text-primary" size={16} />
                  </div>
                  <p className="text-[26px] font-bold text-primary leading-none">
                    {data.totalUnits}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mt-1.5">
                    across your portfolio
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Expiring leases panel */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-primary">
                Leases expiring in 30 days
              </h2>
              <Link
                to="/leases"
                className="text-[13px] font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {isLoading ? (
              <div className="p-5 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-14 bg-surface-container rounded-lg animate-pulse"
                  />
                ))}
              </div>
            ) : !data || data.expiringLeases.length === 0 ? (
              <div className="p-10 text-center">
                <Clock className="text-outline-variant mx-auto mb-3" size={28} />
                <p className="text-body-sm text-surface-on-surface-variant">
                  Nothing expiring in the next 30 days.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-outline-variant">
                {data.expiringLeases.map((lease) => (
                  <Link
                    key={lease.id}
                    to={`/leases/${lease.id}`}
                    className="flex items-center justify-between px-5 py-4 hover:bg-surface-container-low transition-colors"
                  >
                    <div>
                      <p className="text-[14px] font-semibold text-on-surface">
                        {lease.tenant?.fullName ?? "Unassigned tenant"}
                      </p>
                      <p className="text-[13px] text-surface-on-surface-variant">
                        {lease.unit.property.name} · Unit {lease.unit.unitNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[13px] font-semibold text-warning-amber">
                        Ends {formatDate(lease.endDate)}
                      </p>
                      <p className="text-[12px] text-surface-on-surface-variant">
                        {formatCurrency(lease.rentAmount)}/mo
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
