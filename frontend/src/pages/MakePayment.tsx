import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { CreditCard } from "lucide-react";
import { getTenantDashboard, type TenantDashboardData } from "@/lib/api/dashboard";
import { createStripePaymentIntent } from "@/lib/api/leases";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? "");

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
}

function PaymentForm({ amount }: { amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const toast = useToast();
  const [isPaying, setIsPaying] = useState(false);

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setIsPaying(true);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/portal/payments/success`,
      },
    });
    if (error) {
      toast.error(error.message ?? "Payment failed — please try again.");
      setIsPaying(false);
      return;
    }
    // Successful confirmations without a required redirect land here directly.
    navigate("/portal/payments/success");
  }

  return (
    <form
      onSubmit={handlePay}
      className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6"
    >
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || isPaying}
        className="w-full mt-5 h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
      >
        {isPaying ? "Processing..." : `Pay ${formatCurrency(amount)}`}
      </button>
    </form>
  );
}

export default function MakePayment() {
  const toast = useToast();
  const [dashboard, setDashboard] = useState<TenantDashboardData | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [methodTab, setMethodTab] = useState<"card" | "ach">("card");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const dash = await getTenantDashboard();
        if (cancelled) return;
        setDashboard(dash);
        if (dash.lease) {
          const { clientSecret: secret } = await createStripePaymentIntent(
            dash.lease.id,
            {
              amount: dash.balance > 0 ? dash.balance : dash.lease.rentAmount,
            },
          );
          if (!cancelled) setClientSecret(secret);
        }
      } catch {
        if (!cancelled) toast.error("Couldn't start the payment — try again.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const amount = dashboard
    ? dashboard.balance > 0
      ? dashboard.balance
      : (dashboard.lease?.rentAmount ?? 0)
    : 0;

  const options = useMemo(
    () =>
      clientSecret ? { clientSecret, appearance: { theme: "stripe" as const } } : null,
    [clientSecret],
  );

  if (isLoading) {
    return (
      <div className="max-w-[560px] mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-[560px] mx-auto p-4 sm:p-0">
      <h1 className="text-[22px] font-bold text-primary mb-6">Make a Payment</h1>

      {/* Amount summary */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <p className="text-label-md text-surface-on-surface-variant mb-1">Amount due</p>
        <p className="text-[28px] font-bold text-primary">{formatCurrency(amount)}</p>
      </div>

      {/* Payment method tabs — Stripe Elements handles the card/ACH split
          internally via PaymentElement, so these tabs are a visual grouping
          only; both currently route to the same PaymentElement instance. */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMethodTab("card")}
          className={`flex-1 h-11 rounded-lg text-[13px] font-semibold border transition-colors flex items-center justify-center gap-2 ${
            methodTab === "card"
              ? "bg-primary text-on-primary border-primary"
              : "border-outline-variant text-surface-on-surface-variant"
          }`}
        >
          <CreditCard size={15} /> Card
        </button>
        <button
          type="button"
          onClick={() => setMethodTab("ach")}
          className={`flex-1 h-11 rounded-lg text-[13px] font-semibold border transition-colors ${
            methodTab === "ach"
              ? "bg-primary text-on-primary border-primary"
              : "border-outline-variant text-surface-on-surface-variant"
          }`}
        >
          Bank (ACH)
        </button>
      </div>

      {options ? (
        <Elements stripe={stripePromise} options={options}>
          <PaymentForm amount={amount} />
        </Elements>
      ) : (
        <p className="text-body-sm text-surface-on-surface-variant text-center py-8">
          No active lease to pay against.
        </p>
      )}
    </div>
  );
}
