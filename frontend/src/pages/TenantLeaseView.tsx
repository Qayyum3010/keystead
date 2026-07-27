import { useEffect, useState } from "react";
import { FileDown, Home, User as UserIcon } from "lucide-react";
import { getTenantDashboard, type TenantDashboardData } from "@/lib/api/dashboard";
import { getLeaseDocument } from "@/lib/api/leases";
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
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function TenantLeaseView() {
  const toast = useToast();
  const [data, setData] = useState<TenantDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await getTenantDashboard();
        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) toast.error("Couldn't load your lease.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleDownload() {
    if (!data?.lease) return;
    setIsDownloading(true);
    try {
      const { url } = await getLeaseDocument(data.lease.id);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      toast.error("Couldn't get your lease document.");
    } finally {
      setIsDownloading(false);
    }
  }

  // Already mobile-first single column — max-width centers it on desktop.
  if (isLoading) {
    return (
      <div className="max-w-[640px] mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    );
  }

  const lease = data?.lease;

  if (!lease) {
    return (
      <div className="max-w-[640px] mx-auto text-center py-12">
        <Home className="text-outline-variant mx-auto mb-3" size={28} />
        <p className="text-body-sm text-surface-on-surface-variant">
          You don't have an active lease on file.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[640px] mx-auto">
      <h1 className="text-[22px] font-bold text-primary mb-6">Your Lease</h1>

      {/* Lease terms card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <h2 className="text-[15px] font-bold text-primary mb-4">
          {lease.unit.property.name} — Unit {lease.unit.unitNumber}
        </h2>
        <p className="text-[13px] text-surface-on-surface-variant mb-4">
          {lease.unit.property.addressLine1}, {lease.unit.property.city},{" "}
          {lease.unit.property.state}
        </p>
        <dl className="space-y-3">
          <div className="flex justify-between text-[13px]">
            <dt className="text-surface-on-surface-variant">Term</dt>
            <dd className="font-semibold text-on-surface text-right">
              {formatDate(lease.startDate)} – {formatDate(lease.endDate)}
            </dd>
          </div>
          <div className="flex justify-between text-[13px]">
            <dt className="text-surface-on-surface-variant">Monthly rent</dt>
            <dd className="font-semibold text-on-surface">
              {formatCurrency(lease.rentAmount)}
            </dd>
          </div>
          <div className="flex justify-between text-[13px]">
            <dt className="text-surface-on-surface-variant">Status</dt>
            <dd className="font-semibold text-on-surface">{lease.status}</dd>
          </div>
        </dl>
      </div>

      {/* Document card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <h2 className="text-[15px] font-bold text-primary mb-3">Lease document</h2>
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50"
        >
          <FileDown size={16} />
          {isDownloading ? "Preparing..." : "Download PDF"}
        </button>
      </div>

      {/* Landlord contact card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
        <h2 className="text-[15px] font-bold text-primary mb-3">
          Questions about your lease?
        </h2>
        <div className="space-y-2 text-[13px] text-surface-on-surface-variant">
          <div className="flex items-center gap-2">
            <UserIcon size={14} />
            <span>Contact your property manager through Maintenance messaging</span>
          </div>
        </div>
      </div>
    </div>
  );
}
