import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Info, Download, Plus, CheckCircle2, MoreHorizontal, Pencil } from "lucide-react";
import {
  getLease,
  getLeaseDocument,
  getLeasePayments,
  terminateLease,
  renewLease,
  type Lease,
  type Payment,
} from "@/lib/api/leases";
import { listTenants, type Tenant } from "@/lib/api/tenants";
import { useToast } from "@/hooks/useToast";
import { RecordPaymentModal } from "@/components/modals/RecordPaymentModal";
import { ApiError } from "@/lib/apiClient";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const PAYMENT_STATUS_STYLES: Record<Payment["status"], string> = {
  COMPLETED: "bg-success/10 text-success",
  PENDING: "bg-warning-amber/10 text-warning-amber",
  FAILED: "bg-error-red/10 text-error-red",
  REFUNDED: "border border-outline-variant text-surface-on-surface-variant",
};

const METHOD_LABELS: Record<Payment["method"], string> = {
  STRIPE_CARD: "Stripe (Card)",
  STRIPE_ACH: "Stripe (ACH)",
  CASH: "Cash",
  CHECK: "Check",
  OTHER: "Other",
};

function computeProgressPercent(lease: Lease): number {
  const start = new Date(lease.startDate).getTime();
  const end = new Date(lease.endDate).getTime();
  const now = Date.now();
  if (now <= start) return 0;
  if (now >= end) return 100;
  return Math.round(((now - start) / (end - start)) * 100);
}

export default function LeaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [lease, setLease] = useState<Lease | null>(null);
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  // `isLoading` is derived by comparing `loadedId` (what we last successfully
  // loaded) against `id` (what we currently want) — no explicit
  // setIsLoading(true) anywhere. The only setState calls in reload() happen
  // after the awaits, inside the async continuation, which is what satisfies
  // the "no synchronous setState in an effect" check.
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const isLoading = loadedId !== id;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Confirmation state for terminate/renew, kept simple (window.confirm-style
  // inline banner) — a full AnimatedModal confirmation is a 12.4.3 follow-up
  // per the checklist ("Add confirmation modal to Terminate Lease"); this
  // subtask's own Dependency line only requires the actions to work against
  // the real API, so a lightweight confirm step satisfies 7.17.3 without
  // duplicating 12.4.3's later, more polished version.
  const [pendingAction, setPendingAction] = useState<"terminate" | "renew" | null>(null);
  const [isActionSaving, setIsActionSaving] = useState(false);

  async function reload(idToLoad: string, cancelledRef: { current: boolean }) {
    try {
      const { lease: fetchedLease } = await getLease(idToLoad);
      const [{ payments: leasePayments }, { tenants }] = await Promise.all([
        getLeasePayments(idToLoad),
        listTenants(),
      ]);
      if (cancelledRef.current) return;
      setLease(fetchedLease);
      setPayments(leasePayments);
      setTenant(tenants.find((t) => t.leaseId === fetchedLease.id) ?? null);
      setLoadedId(idToLoad);
    } catch {
      if (!cancelledRef.current) toast.error("Couldn't load this lease.");
    }
  }

  useEffect(() => {
    if (!id) return;
    const cancelledRef = { current: false };

    (async () => {
      await reload(id, cancelledRef);
    })();

    return () => {
      cancelledRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Manual re-fetch after a mutating action (terminate/renew/record payment).
  // Since `id` hasn't changed, `loadedId === id` stays true throughout, so
  // this correctly does NOT flip the full-page loading skeleton back on —
  // it's a background refresh, which is what we want here.
  async function load() {
    if (!id) return;
    await reload(id, { current: false });
  }

  async function handleDownload() {
    if (!id) return;
    try {
      const { url } = await getLeaseDocument(id);
      window.open(url, "_blank");
    } catch {
      toast.error("Couldn't generate the lease document link.");
    }
  }

  async function handleTerminate() {
    if (!id) return;
    setIsActionSaving(true);
    try {
      await terminateLease(id);
      toast.success("Lease terminated.");
      setPendingAction(null);
      await load();
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Couldn't terminate this lease.",
      );
    } finally {
      setIsActionSaving(false);
    }
  }

  async function handleRenew() {
    if (!id || !lease) return;
    setIsActionSaving(true);
    try {
      const start = new Date(lease.endDate);
      start.setDate(start.getDate() + 1);
      const end = new Date(start);
      end.setFullYear(end.getFullYear() + 1);

      const { lease: newLease } = await renewLease(id, {
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        rentAmount: lease.rentAmount,
        depositAmount: lease.depositAmount ?? undefined,
        rentDueDay: lease.rentDueDay,
        lateFeeType: lease.lateFeeType,
        lateFeeAmount: lease.lateFeeAmount ?? undefined,
        gracePeriodDays: lease.gracePeriodDays,
      });
      toast.success("Lease renewed — a new one-year term was created.");
      setPendingAction(null);
      navigate(`/leases/${newLease.id}`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Couldn't renew this lease.");
    } finally {
      setIsActionSaving(false);
    }
  }

  if (isLoading || !lease) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto space-y-6 animate-pulse">
        <div className="h-6 w-48 bg-surface-container rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6">
          <div className="h-64 bg-surface-container rounded-xl" />
          <div className="h-64 bg-surface-container rounded-xl" />
        </div>
      </div>
    );
  }

  const progressPercent = computeProgressPercent(lease);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px] mb-6 flex-wrap">
        <Link to="/leases" className="text-primary font-semibold hover:underline">
          Leases
        </Link>
        <span className="text-surface-on-surface-variant">/</span>
        <span className="text-surface-on-surface-variant truncate">
          {tenant?.fullName ?? "Tenant"} — Unit {tenant?.unit.unitNumber ?? "—"}
        </span>
      </nav>

      {/* Header block */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[18px] shrink-0">
            {(tenant?.fullName ?? "T")
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[20px] font-bold text-primary">
                {tenant?.fullName ?? "Tenant"}
              </h1>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  lease.status === "ACTIVE"
                    ? "bg-success/10 text-success"
                    : lease.status === "EXPIRED"
                      ? "border border-outline-variant text-surface-on-surface-variant"
                      : "bg-error-red/10 text-error-red"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {lease.status}
              </span>
            </div>
            <p className="text-[13px] text-surface-on-surface-variant">
              Unit {tenant?.unit.unitNumber ?? "—"} · {tenant?.unit.property.name ?? "—"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lease.status === "ACTIVE" && (
            <div className="hidden md:block text-right">
              <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                Lease Progress
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-32 h-2 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-[13px] font-semibold">{progressPercent}%</span>
              </div>
            </div>
          )}

          <button className="h-10 px-4 rounded-lg border border-primary text-primary text-[13px] font-semibold hover:bg-primary/5 transition-colors flex items-center gap-1.5">
            <Pencil size={15} />
            <span className="hidden sm:inline">Edit Terms</span>
          </button>

          {lease.status === "ACTIVE" && (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="p-2 text-surface-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container"
              >
                <MoreHorizontal size={20} />
              </button>
              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 w-48 bg-surface-container-lowest rounded-lg shadow-lg border border-outline-variant/50 py-1 z-20">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setPendingAction("renew");
                      }}
                      className="w-full text-left px-4 py-2 text-[13px] text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-2"
                    >
                      Renew Lease
                    </button>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        setPendingAction("terminate");
                      }}
                      className="w-full text-left px-4 py-2 text-[13px] text-error-red hover:bg-error-red/10 transition-colors flex items-center gap-2"
                    >
                      Terminate Lease
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Inline confirm banner for terminate/renew */}
      {pendingAction && (
        <div className="mb-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-[13px] text-on-surface">
            {pendingAction === "terminate"
              ? "Terminate this lease? The unit will be marked vacant immediately. This can't be undone."
              : "Renew this lease for a new one-year term at the same rent and terms, starting the day after the current end date?"}
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setPendingAction(null)}
              disabled={isActionSaving}
              className="h-9 px-3 rounded-lg border border-outline-variant text-[13px] font-semibold hover:bg-surface-container transition-colors disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              onClick={pendingAction === "terminate" ? handleTerminate : handleRenew}
              disabled={isActionSaving}
              className={`h-9 px-3 rounded-lg text-[13px] font-semibold text-white transition-colors disabled:opacity-60 ${
                pendingAction === "terminate"
                  ? "bg-error-red hover:opacity-90"
                  : "bg-primary hover:opacity-90"
              }`}
            >
              {isActionSaving
                ? "Working..."
                : pendingAction === "terminate"
                  ? "Terminate"
                  : "Renew"}
            </button>
          </div>
        </div>
      )}

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-[16px] font-bold text-primary mb-4">
              <Info size={18} />
              Lease Terms
            </h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Start Date
                </p>
                <p className="text-[14px] font-medium">{formatDate(lease.startDate)}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  End Date
                </p>
                <p className="text-[14px] font-medium">{formatDate(lease.endDate)}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Monthly Rent
                </p>
                <p className="text-[18px] font-bold text-primary">
                  {formatCurrency(lease.rentAmount)}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Due Day
                </p>
                <p className="text-[14px] font-medium">
                  {lease.rentDueDay}
                  {lease.rentDueDay === 1 ? "st" : "th"} of each month
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Deposit
                </p>
                <p className="text-[14px] font-medium">
                  {lease.depositAmount != null
                    ? formatCurrency(lease.depositAmount)
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Late Fee
                </p>
                <p className="text-[14px] font-medium">
                  {lease.lateFeeType === "NONE"
                    ? "None"
                    : `${lease.lateFeeType === "FLAT" ? formatCurrency(lease.lateFeeAmount ?? 0) : `${lease.lateFeeAmount ?? 0}%`}, ${lease.gracePeriodDays}-day grace period`}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
            <h3 className="text-[14px] font-bold text-primary mb-3">Lease Document</h3>
            <div className="flex items-center p-3 bg-surface-container-low rounded-lg border border-outline-variant/40">
              <div className="w-12 h-14 bg-white rounded shadow-sm flex items-center justify-center mr-3 shrink-0 relative overflow-hidden">
                <span className="absolute bottom-0 left-0 right-0 bg-error-red text-white text-[9px] text-center font-bold py-0.5">
                  PDF
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium truncate">
                  Lease_Agreement_Unit{tenant?.unit.unitNumber ?? ""}.pdf
                </p>
                <p className="text-[12px] text-surface-on-surface-variant">
                  Generated automatically
                </p>
              </div>
              <button
                onClick={handleDownload}
                className="ml-3 px-3 py-1.5 border border-primary text-primary text-[12px] font-semibold rounded-lg hover:bg-primary hover:text-on-primary transition-all flex items-center gap-1.5 shrink-0"
              >
                <Download size={15} />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Right column — Payment Ledger */}
        <div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-primary">Payment Ledger</h3>
              <button
                onClick={() => setIsPaymentModalOpen(true)}
                className="px-3.5 py-2 bg-primary text-on-primary rounded-lg text-[13px] font-semibold flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">Record Payment</span>
              </button>
            </div>

            {(() => {
              const balance = payments
                .filter((p) => p.status === "PENDING")
                .reduce((sum, p) => sum + p.amount, 0);
              const isPaidInFull = balance === 0;
              return (
                <div
                  className={`rounded-lg p-3 mb-4 flex items-center gap-2.5 ${
                    isPaidInFull ? "bg-success/10" : "bg-warning-amber/10"
                  }`}
                >
                  <CheckCircle2
                    size={18}
                    className={
                      isPaidInFull
                        ? "text-success shrink-0"
                        : "text-warning-amber shrink-0"
                    }
                  />
                  <p
                    className={`text-[13px] font-bold ${isPaidInFull ? "text-success" : "text-warning-amber"}`}
                  >
                    Current Balance: {formatCurrency(balance)}{" "}
                    {isPaidInFull ? "— Paid in full" : "— Outstanding"}
                  </p>
                </div>
              );
            })()}

            {payments.length === 0 ? (
              <p className="text-center py-8 text-body-sm text-surface-on-surface-variant">
                No payments recorded yet.
              </p>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto flex-1">
                  <table className="w-full text-left">
                    <thead className="border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                      <tr>
                        <th className="py-2.5">Due Date</th>
                        <th className="py-2.5 text-right">Amount</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5">Method</th>
                        <th className="py-2.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px]">
                      {payments.map((p) => (
                        <tr
                          key={p.id}
                          className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors"
                        >
                          <td className="py-2.5">{formatDate(p.dueDate)}</td>
                          <td className="py-2.5 text-right font-bold text-primary">
                            {formatCurrency(p.amount)}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="bg-surface-container px-2 py-0.5 rounded text-[11px]">
                              {p.type}
                            </span>
                          </td>
                          <td className="py-2.5 text-surface-on-surface-variant">
                            {METHOD_LABELS[p.method]}
                          </td>
                          <td className="py-2.5 text-right">
                            <span
                              className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${PAYMENT_STATUS_STYLES[p.status]}`}
                            >
                              {p.status === "COMPLETED" ? "Paid" : p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile stacked list */}
                <div className="md:hidden divide-y divide-outline-variant/30 flex-1 overflow-y-auto">
                  {payments.map((p) => (
                    <div
                      key={p.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[13px] font-medium">{formatDate(p.dueDate)}</p>
                        <p className="text-[12px] text-surface-on-surface-variant">
                          {p.type} · {METHOD_LABELS[p.method]}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[13px] font-bold text-primary">
                          {formatCurrency(p.amount)}
                        </p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 text-[11px] font-bold rounded-full ${PAYMENT_STATUS_STYLES[p.status]}`}
                        >
                          {p.status === "COMPLETED" ? "Paid" : p.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <p className="text-center text-[12px] text-surface-on-surface-variant pt-8">
        Lease ID: {lease.id}
      </p>

      <RecordPaymentModal
        open={isPaymentModalOpen}
        onOpenChange={setIsPaymentModalOpen}
        leaseId={lease.id}
        defaultAmount={lease.rentAmount}
        onRecorded={load}
      />
    </div>
  );
}
