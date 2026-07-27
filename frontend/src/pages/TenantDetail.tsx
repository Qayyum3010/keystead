import { useEffect, useState } from "react";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  getTenantDetail,
  type TenantDetail as TenantDetailData,
} from "@/lib/api/tenants";
import { useToast } from "@/hooks/useToast";

type Tab = "payments" | "maintenance";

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

const PAYMENT_STATUS_STYLES: Record<string, string> = {
  COMPLETED: "bg-success/10 text-success",
  PENDING: "bg-warning-amber/10 text-warning-amber",
  FAILED: "bg-error-red/10 text-error-red",
  REFUNDED: "border border-outline-variant text-surface-on-surface-variant",
};

const TICKET_STATUS_STYLES: Record<string, string> = {
  OPEN: "border border-outline-variant text-surface-on-surface-variant",
  IN_PROGRESS: "bg-secondary/10 text-secondary",
  RESOLVED: "bg-success/10 text-success",
  CLOSED: "bg-surface-container text-surface-on-surface-variant",
};

export default function TenantDetail() {
  const { id } = useParams();
  const toast = useToast();
  const [data, setData] = useState<TenantDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("payments");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const detail = await getTenantDetail(id!);
        if (!cancelled) setData(detail);
      } catch {
        if (!cancelled) toast.error("Couldn't load this tenant.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (isLoading || !data) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto space-y-6 animate-pulse">
        <div className="h-5 w-32 bg-surface-container rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
          <div className="h-56 bg-surface-container rounded-xl" />
          <div className="h-56 bg-surface-container rounded-xl" />
        </div>
      </div>
    );
  }

  const { tenant, lease, payments, maintenanceRequests } = data;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      <Link
        to="/tenants"
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline mb-6"
      >
        <ArrowLeft size={15} />
        Back to Tenants
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Left: profile / lease / contact */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5">
            <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[18px] mb-3">
              {tenant.fullName
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </div>
            <h1 className="text-[18px] font-bold text-primary mb-1">{tenant.fullName}</h1>
            <p className="text-[13px] text-surface-on-surface-variant mb-4">
              {lease.unit.unitNumber} · {lease.unit.property.name}
            </p>
            <div className="space-y-2 text-[13px]">
              <div className="flex items-center gap-2 text-surface-on-surface-variant">
                <Mail size={14} />
                {tenant.email}
              </div>
              {tenant.phone && (
                <div className="flex items-center gap-2 text-surface-on-surface-variant">
                  <Phone size={14} />
                  {tenant.phone}
                </div>
              )}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5">
            <h3 className="text-[13px] font-bold text-surface-on-surface-variant uppercase tracking-wide mb-3">
              Current Lease
            </h3>
            <p className="text-[18px] font-bold text-primary mb-1">
              {formatCurrency(lease.rentAmount)}/mo
            </p>
            <p className="text-[13px] text-surface-on-surface-variant">
              Ends {formatDate(lease.endDate)}
            </p>
          </div>
        </div>

        {/* Right: tabs */}
        <div>
          <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full border border-outline-variant/50 w-full sm:w-fit mb-4 overflow-x-auto">
            {(["payments", "maintenance"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2.5 sm:py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all min-h-[44px] sm:min-h-0 ${
                  tab === t
                    ? "bg-primary text-on-primary"
                    : "text-surface-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {t === "payments" ? "Payment History" : "Maintenance History"}
              </button>
            ))}
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
            {tab === "payments" ? (
              payments.length === 0 ? (
                <p className="text-center py-8 text-body-sm text-surface-on-surface-variant">
                  No payments recorded yet.
                </p>
              ) : (
                <>
                  <div className="hidden sm:block">
                    <table className="w-full text-left">
                      <thead className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                        <tr>
                          <th className="px-5 py-3">Due Date</th>
                          <th className="px-5 py-3 text-right">Amount</th>
                          <th className="px-5 py-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant">
                        {payments.map((p) => (
                          <tr key={p.id}>
                            <td className="px-5 py-3 text-[13px]">
                              {formatDate(p.dueDate)}
                            </td>
                            <td className="px-5 py-3 text-right text-[13px] font-semibold">
                              {formatCurrency(p.amount)}
                            </td>
                            <td className="px-5 py-3 text-right">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${PAYMENT_STATUS_STYLES[p.status]}`}
                              >
                                {p.status === "COMPLETED" ? "Paid" : p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="sm:hidden divide-y divide-outline-variant">
                    {payments.map((p) => (
                      <div key={p.id} className="p-4 flex items-center justify-between">
                        <div>
                          <p className="text-[13px] font-semibold">
                            {formatDate(p.dueDate)}
                          </p>
                          <p className="text-[13px] text-surface-on-surface-variant">
                            {formatCurrency(p.amount)}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${PAYMENT_STATUS_STYLES[p.status]}`}
                        >
                          {p.status === "COMPLETED" ? "Paid" : p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )
            ) : maintenanceRequests.length === 0 ? (
              <p className="text-center py-8 text-body-sm text-surface-on-surface-variant">
                No maintenance requests yet.
              </p>
            ) : (
              <>
                <div className="hidden sm:block">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                      <tr>
                        <th className="px-5 py-3">Title</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                      {maintenanceRequests.map((t) => (
                        <tr key={t.id}>
                          <td className="px-5 py-3 text-[13px] font-medium">{t.title}</td>
                          <td className="px-5 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${TICKET_STATUS_STYLES[t.status]}`}
                            >
                              {t.status}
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
                <div className="sm:hidden divide-y divide-outline-variant">
                  {maintenanceRequests.map((t) => (
                    <div key={t.id} className="p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-[13px] font-semibold">{t.title}</p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${TICKET_STATUS_STYLES[t.status]}`}
                        >
                          {t.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-surface-on-surface-variant">
                        {formatDate(t.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
