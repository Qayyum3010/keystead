import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { createManualPayment, type CreateManualPaymentPayload } from "@/lib/api/payments";
import { ApiError } from "@/lib/apiClient";
import { useToast } from "@/hooks/useToast";

interface RecordPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leaseId: string;
  defaultAmount?: number;
  onRecorded: () => void | Promise<void>;
}

const todayIso = () => new Date().toISOString().slice(0, 10);

export function RecordPaymentModal({
  open,
  onOpenChange,
  leaseId,
  defaultAmount,
  onRecorded,
}: RecordPaymentModalProps) {
  const toast = useToast();
  const [amount, setAmount] = useState(defaultAmount ? String(defaultAmount) : "");
  const [method, setMethod] = useState<CreateManualPaymentPayload["method"]>("CASH");
  const [type, setType] = useState<CreateManualPaymentPayload["type"]>("RENT");
  const [datePaid, setDatePaid] = useState(todayIso());
  const [notes, setNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset the form each time the modal transitions from closed → open, so a
  // second payment on the same lease doesn't start pre-filled with the
  // previous one's notes. Compared against a *state* value (not a ref) per
  // React's guidance on resetting state on a prop transition — reading a
  // ref's .current during render is disallowed even for this pattern, but
  // comparing/writing plain state during render is fine and won't cause
  // extra renders since React bails out when the value doesn't change.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setAmount(defaultAmount ? String(defaultAmount) : "");
      setMethod("CASH");
      setType("RENT");
      setDatePaid(todayIso());
      setNotes("");
      setError(null);
    }
  }

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const parsedAmount = Number(amount.replace(/,/g, ""));
    if (!parsedAmount || parsedAmount <= 0) {
      setError("Enter a valid amount.");
      return;
    }

    setIsSaving(true);
    try {
      await createManualPayment(leaseId, {
        amount: parsedAmount,
        method,
        type,
        paidDate: new Date(datePaid).toISOString(),
        dueDate: new Date(datePaid).toISOString(),
        notes: notes || undefined,
      });
      toast.success("Payment recorded.");
      onOpenChange(false);
      await onRecorded();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't record this payment.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => !isSaving && onOpenChange(false)}
      />

      {/* Dialog — full-screen sheet on mobile (7.18.3), centered modal on desktop */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative bg-surface-container-lowest w-full h-full sm:h-auto sm:max-w-[480px] sm:rounded-xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-outline-variant shrink-0">
          <h2 className="text-[18px] font-bold text-primary">Record Payment</h2>
          <button
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-surface-on-surface-variant disabled:opacity-60"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form
          id="record-payment-form"
          onSubmit={handleSubmit}
          className="px-5 sm:px-6 py-6 space-y-5 overflow-y-auto flex-1"
        >
          {error && (
            <div className="bg-error-red/10 border border-error-red/20 text-error-red text-[13px] rounded-lg p-3">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
              Amount
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-[18px] font-bold text-primary">
                $
              </span>
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-8 pr-3 py-3 rounded-lg border border-outline-variant bg-white text-[18px] font-bold text-primary focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
                inputMode="decimal"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
                Payment Method
              </label>
              <select
                value={method}
                onChange={(e) =>
                  setMethod(e.target.value as CreateManualPaymentPayload["method"])
                }
                className="w-full px-3 py-3 rounded-lg border border-outline-variant bg-white text-[14px] focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
              >
                <option value="CASH">Cash</option>
                <option value="CHECK">Check</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
                Payment Type
              </label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as CreateManualPaymentPayload["type"])
                }
                className="w-full px-3 py-3 rounded-lg border border-outline-variant bg-white text-[14px] focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
              >
                <option value="RENT">Rent</option>
                <option value="DEPOSIT">Security Deposit</option>
                <option value="LATE_FEE">Late Fee</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
              Date Paid
            </label>
            <input
              type="date"
              value={datePaid}
              onChange={(e) => setDatePaid(e.target.value)}
              className="w-full px-3 py-3 rounded-lg border border-outline-variant bg-white text-[14px] focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[13px] font-semibold text-surface-on-surface-variant">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about this payment..."
              rows={3}
              className="w-full px-3 py-3 rounded-lg border border-outline-variant bg-white text-[14px] placeholder:text-outline focus:ring-2 focus:ring-secondary focus:border-secondary outline-none resize-none"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
            className="h-11 px-4 rounded-lg border border-outline-variant text-[13px] font-semibold text-surface-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="record-payment-form"
            disabled={isSaving}
            className="h-11 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save Payment"}
          </button>
        </div>
      </div>
    </div>
  );
}
