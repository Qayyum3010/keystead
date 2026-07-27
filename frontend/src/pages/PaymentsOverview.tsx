import { useEffect, useMemo, useState } from "react";
import { Download, TrendingUp, AlertTriangle, Landmark } from "lucide-react";
import {
  getPaymentsSummary,
  listPayments,
  getPaymentsExportUrl,
  type PaymentWithLeaseInfo,
} from "@/lib/api/payments";
import { listProperties, type Property } from "@/lib/api/properties";
import type { PaymentStatus } from "@/lib/api/leases";
import { useToast } from "@/hooks/useToast";

type FilterTab = "ALL" | "PAID" | "OVERDUE" | "PENDING";
const PAGE_SIZE = 10;

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const METHOD_LABELS: Record<string, string> = {
  STRIPE_CARD: "Stripe (Card)",
  STRIPE_ACH: "Stripe (ACH)",
  CASH: "Cash",
  CHECK: "Check",
  OTHER: "Other",
};

function statusBadge(payment: PaymentWithLeaseInfo) {
  const isOverdue =
    payment.status === "PENDING" && new Date(payment.dueDate) < new Date();
  if (payment.status === "COMPLETED") {
    return (
      <span className="bg-success/10 text-success px-2.5 py-1 rounded-full text-[11px] font-bold">
        Paid
      </span>
    );
  }
  if (isOverdue) {
    return (
      <span className="bg-error-red/10 text-error-red px-2.5 py-1 rounded-full text-[11px] font-bold">
        Overdue
      </span>
    );
  }
  if (payment.status === "PENDING") {
    return (
      <span className="bg-surface-container text-surface-on-surface-variant px-2.5 py-1 rounded-full text-[11px] font-bold">
        Pending
      </span>
    );
  }
  return (
    <span className="border border-outline-variant text-surface-on-surface-variant px-2.5 py-1 rounded-full text-[11px] font-bold">
      {payment.status}
    </span>
  );
}

export default function PaymentsOverview() {
  const toast = useToast();
  const [properties, setProperties] = useState<Property[]>([]);
  const [propertyFilter, setPropertyFilter] = useState<string>("all");
  const [filterTab, setFilterTab] = useState<FilterTab>("ALL");
  const [page, setPage] = useState(1);

  const [summary, setSummary] = useState<{
    collected: number;
    overdue: number;
    expected: number;
  } | null>(null);
  const [payments, setPayments] = useState<PaymentWithLeaseInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const statusParam: PaymentStatus | undefined =
    filterTab === "PAID"
      ? "COMPLETED"
      : filterTab === "PENDING" || filterTab === "OVERDUE"
        ? "PENDING"
        : undefined;

  useEffect(() => {
    listProperties()
      .then(({ properties }) => setProperties(properties))
      .catch(() => toast.error("Couldn't load properties."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const propertyId = propertyFilter === "all" ? undefined : propertyFilter;
        const [summaryRes, paymentsRes] = await Promise.all([
          getPaymentsSummary({ propertyId }),
          listPayments({ propertyId, status: statusParam, page, pageSize: PAGE_SIZE }),
        ]);
        if (cancelled) return;
        setSummary(summaryRes);
        setPayments(paymentsRes.payments);
        setTotal(paymentsRes.total);
      } catch {
        if (!cancelled) toast.error("Couldn't load payments.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyFilter, filterTab, page]);

  const visiblePayments = useMemo(() => {
    // "Overdue" isn't its own server-side status filter value (PENDING covers
    // both pending and overdue) — narrow to genuinely-overdue rows client-side
    // when that tab is selected, same category of client-side narrowing as
    // resolveAccessibleLeaseIds's server-side overdue math in getPaymentsSummary.
    if (filterTab === "OVERDUE") {
      return payments.filter(
        (p) => p.status === "PENDING" && new Date(p.dueDate) < new Date(),
      );
    }
    if (filterTab === "PENDING") {
      return payments.filter((p) => !(new Date(p.dueDate) < new Date()));
    }
    return payments;
  }, [payments, filterTab]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function handleExport() {
    const propertyId = propertyFilter === "all" ? undefined : propertyFilter;
    window.open(getPaymentsExportUrl({ propertyId }), "_blank");
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Payments</h1>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-primary text-primary text-[13px] font-semibold hover:bg-primary/5 transition-colors"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <select
          value={propertyFilter}
          onChange={(e) => {
            setPropertyFilter(e.target.value);
            setPage(1);
          }}
          className="bg-surface-container-lowest border border-outline-variant text-[13px] rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none w-fit"
        >
          <option value="all">All Properties</option>
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 bg-surface-container-lowest p-1 rounded-full border border-outline-variant w-fit overflow-x-auto">
          {(["ALL", "PAID", "OVERDUE", "PENDING"] as FilterTab[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                setFilterTab(t);
                setPage(1);
              }}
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
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">
                Total Collected
              </p>
              <h3 className="text-[22px] font-bold mt-1">
                {formatCurrency(summary?.collected ?? 0)}
              </h3>
            </div>
            <div className="bg-success/10 text-success p-2 rounded-lg">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-success" />
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">Total Overdue</p>
              <h3 className="text-[22px] font-bold mt-1 text-error-red">
                {formatCurrency(summary?.overdue ?? 0)}
              </h3>
            </div>
            <div className="bg-error-red/10 text-error-red p-2 rounded-lg">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-error-red" />
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">
                Total Expected
              </p>
              <h3 className="text-[22px] font-bold mt-1 text-primary">
                {formatCurrency(summary?.expected ?? 0)}
              </h3>
            </div>
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <Landmark size={20} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-primary" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-5 py-3 border-b border-outline-variant">
          <h3 className="text-[13px] font-bold text-on-surface">Recent Transactions</h3>
        </div>

        {isLoading ? (
          <div className="p-6 space-y-3 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-surface-container rounded-lg" />
            ))}
          </div>
        ) : visiblePayments.length === 0 ? (
          <p className="text-center py-10 text-body-sm text-surface-on-surface-variant">
            No payments recorded yet.
          </p>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                  <tr>
                    <th className="px-5 py-3">Due Date</th>
                    <th className="px-5 py-3">Tenant</th>
                    <th className="px-5 py-3">Property / Unit</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Method</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {visiblePayments.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-surface-container-low transition-colors"
                    >
                      <td className="px-5 py-3 text-[13px]">{formatDate(p.dueDate)}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-[11px] font-bold">
                            {p.lease.tenant.fullName
                              .split(" ")
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <span className="font-semibold text-[13px]">
                            {p.lease.tenant.fullName}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                        {p.lease.unit.property.name} · {p.lease.unit.unitNumber}
                      </td>
                      <td className="px-5 py-3 text-[13px] font-bold">
                        {formatCurrency(p.amount)}
                      </td>
                      <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                        {METHOD_LABELS[p.method] ?? p.method}
                      </td>
                      <td className="px-5 py-3">{statusBadge(p)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="md:hidden divide-y divide-outline-variant">
              {visiblePayments.map((p) => (
                <div key={p.id} className="p-4">
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-semibold text-[14px]">
                      {p.lease.tenant.fullName}
                    </span>
                    {statusBadge(p)}
                  </div>
                  <p className="text-[13px] text-surface-on-surface-variant">
                    {p.lease.unit.property.name} · {p.lease.unit.unitNumber}
                  </p>
                  <p className="text-[13px] font-bold mt-0.5">
                    {formatCurrency(p.amount)} · {formatDate(p.dueDate)}
                  </p>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="px-5 py-3 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between">
              <p className="text-[12px] text-surface-on-surface-variant">
                Showing {payments.length} of {total} transactions
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="px-3 py-1.5 rounded-lg border border-outline-variant text-[12px] font-semibold disabled:opacity-30 hover:bg-surface-container transition-colors"
                >
                  Prev
                </button>
                <span className="text-[12px] font-bold">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="px-3 py-1.5 rounded-lg border border-outline-variant text-[12px] font-semibold disabled:opacity-30 hover:bg-surface-container transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
