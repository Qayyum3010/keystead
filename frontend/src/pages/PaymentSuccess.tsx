import { Link } from "react-router-dom";
import { CheckCircle2, Receipt, ArrowRight } from "lucide-react";

export default function PaymentSuccess() {
  return (
    <div className="max-w-[480px] mx-auto flex flex-col items-center text-center py-10 sm:py-16 px-4">
      <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-5">
        <CheckCircle2 className="text-success" size={32} />
      </div>
      <h1 className="text-[22px] font-bold text-primary mb-2">Payment Successful</h1>
      <p className="text-body-sm text-surface-on-surface-variant mb-8">
        Your payment has been received. A receipt has been recorded on your payment
        history.
      </p>

      <div className="w-full flex flex-col gap-3">
        <Link
          to="/portal/payments"
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors"
        >
          <Receipt size={16} />
          View Receipt
        </Link>
        <Link
          to="/portal"
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-outline-variant font-semibold text-[13px] hover:bg-surface-container transition-colors"
        >
          Back to Dashboard
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
