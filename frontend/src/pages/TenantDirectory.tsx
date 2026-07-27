import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { listTenants, type Tenant } from "@/lib/api/tenants";
import { useToast } from "@/hooks/useToast";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

export default function TenantDirectory() {
  const toast = useToast();
  const [tenants, setTenants] = useState<Tenant[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const { tenants: allTenants } = await listTenants({
          search: search || undefined,
        });
        if (!cancelled) setTenants(allTenants);
      } catch {
        if (!cancelled) toast.error("Couldn't load tenants.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }, 250); // debounce search typing
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Tenants</h1>
      </div>

      <div className="relative mb-5 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-surface-variant"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tenants by name..."
          className="w-full bg-surface-container-lowest border border-outline-variant text-[13px] rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-surface-container rounded-xl" />
          ))}
        </div>
      ) : (tenants ?? []).length === 0 ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-xl p-10 text-center">
          <p className="text-body-sm text-surface-on-surface-variant">
            No tenants found.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
                <tr>
                  <th className="px-5 py-3">Tenant</th>
                  <th className="px-5 py-3">Unit</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Balance</th>
                  <th className="px-5 py-3">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {(tenants ?? []).map((t) => (
                  <tr
                    key={t.tenantId}
                    className="hover:bg-surface-container-low cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3">
                      <Link
                        to={`/tenants/${t.tenantId}`}
                        className="flex items-center gap-2.5"
                      >
                        <div className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-[11px] font-bold">
                          {t.fullName
                            .split(" ")
                            .map((p) => p[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <span className="font-semibold text-primary text-[14px]">
                          {t.fullName}
                        </span>
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                      {t.unit.unitNumber} · {t.unit.property.name}
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-success/10 text-success">
                        Current
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-[13px] font-semibold">
                      {t.balance > 0 ? (
                        <span className="text-warning-amber">
                          {formatCurrency(t.balance)}
                        </span>
                      ) : (
                        <span className="text-success">Paid</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                      {t.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards — avatar/name/unit/balance */}
          <div className="md:hidden space-y-3">
            {(tenants ?? []).map((t) => (
              <Link
                key={t.tenantId}
                to={`/tenants/${t.tenantId}`}
                className="flex items-center gap-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-4"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-[13px] font-bold shrink-0">
                  {t.fullName
                    .split(" ")
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-[14px] truncate">
                    {t.fullName}
                  </p>
                  <p className="text-[12px] text-surface-on-surface-variant truncate">
                    {t.unit.unitNumber} · {t.unit.property.name}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  {t.balance > 0 ? (
                    <span className="text-[13px] font-bold text-warning-amber">
                      {formatCurrency(t.balance)}
                    </span>
                  ) : (
                    <span className="text-[13px] font-bold text-success">Paid</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
