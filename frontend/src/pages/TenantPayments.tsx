import { useEffect, useState } from "react";
import { Receipt, DollarSign, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getTenantDashboard, type TenantDashboardData } from "@/lib/api/dashboard";
import { getLeasePayments, type Payment } from "@/lib/api/leases";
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

const STATUS_STYLES: Record<Payment["status"], string> = {
  COMPLETED: "bg-success/10 text-success",
  PENDING: "bg-warning-amber/10 text-warning-amber",
  FAILED: "bg-error-red/10 text-error-red",
  REFUNDED: "bg-outline-variant/40 text-surface-on-surface-variant",
};

export default function TenantPayments() {
  const toast = useToast();
  const [dashboard, setDashboard] = useState<TenantDashboardData | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const dash = await getTenantDashboard();
        if (cancelled) return;
        setDashboard(dash);
        if (dash.lease) {
          const { payments: list } = await getLeasePayments(dash.lease.id);
          if (!cancelled) setPayments(list);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't load your payment history.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Already mobile-first single column — max-width centers it on desktop.
  if (isLoading) {
    return (
      <div className="max-w-[720px] mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto">
      <h1 className="text-[22px] font-bold text-primary mb-6">Payments</h1>

      {/* Balance card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-label-md text-surface-on-surface-variant">
            Balance due
          </span>
          <DollarSign
            className={dashboard && dashboard.balance > 0 ? "text-error-red" : "text-success"}
            size={18}
          />
        </div>
        <p className="text-[28px] font-bold text-primary leading-none">
          {formatCurrency(dashboard?.balance ?? 0)}
        </p>
        {dashboard && dashboard.balance > 0 && (
          <Link
            to="/portal/payments/pay"
            className="mt-4 inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors"
          >
            Make a payment <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* Payment history */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-outline-variant">
          <h2 className="text-[15px] font-bold text-primary">Payment history</h2>
        </div>
        {payments.length === 0 ? (
          <div className="p-10 text-center">
            <Receipt className="text-outline-variant mx-auto mb-3" size={28} />
            <p className="text-body-sm text-surface-on-surface-variant">
              No payments recorded yet.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-outline-variant">
            {payments.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface">
                    {p.type === "RENT"
                      ? "Rent"
                      : p.type === "LATE_FEE"
                        ? "Late fee"
                        : p.type === "DEPOSIT"
                          ? "Deposit"
                          : "Payment"}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant mt-0.5">
                    {p.paidDate ? formatDate(p.paidDate) : `Due ${formatDate(p.dueDate)}`}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[14px] font-semibold text-on-surface">
                    {formatCurrency(p.amount)}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-1 rounded-full ${STATUS_STYLES[p.status]}`}
                  >
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
