import { useEffect, useMemo, useState } from "react";
import { Download, TrendingUp, AlertTriangle, Building2 } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { getReports, type IncomeByPropertyMonth } from "@/lib/api/reports";
import { useToast } from "@/hooks/useToast";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatMonthLabel(month: string) {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
}

const RANGE_OPTIONS = [
  { label: "3 months", value: 3 },
  { label: "6 months", value: 6 },
  { label: "12 months", value: 12 },
];

export default function Reports() {
  const toast = useToast();
  const [months, setMonths] = useState(6);
  const [data, setData] = useState<IncomeByPropertyMonth[]>([]);
  const [delinquencyRate, setDelinquencyRate] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const res = await getReports(months);
        if (cancelled) return;
        setData(res.incomeByPropertyMonth);
        setDelinquencyRate(res.delinquencyRate);
      } catch {
        if (!cancelled) toast.error("Couldn't load reports.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [months]);

  const totalIncome = useMemo(() => data.reduce((sum, d) => sum + d.income, 0), [data]);
  const propertyCount = useMemo(
    () => new Set(data.map((d) => d.propertyId)).size,
    [data],
  );

  // Trend: total income per month, across all properties.
  const trendData = useMemo(() => {
    const byMonth = new Map<string, number>();
    for (const d of data) byMonth.set(d.month, (byMonth.get(d.month) ?? 0) + d.income);
    return Array.from(byMonth.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, income]) => ({ month: formatMonthLabel(month), income }));
  }, [data]);

  // By-property: income per property for the most recent month in range.
  const byPropertyData = useMemo(() => {
    if (data.length === 0) return [];
    const latestMonth = data.reduce(
      (max, d) => (d.month > max ? d.month : max),
      data[0].month,
    );
    return data
      .filter((d) => d.month === latestMonth)
      .map((d) => ({ name: d.propertyName, income: d.income }))
      .sort((a, b) => b.income - a.income);
  }, [data]);

  function handleExport() {
    const header = "Property,Month,Income\n";
    const rows = data.map((d) => `"${d.propertyName}",${d.month},${d.income}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keystead-reports-${months}mo.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Reports</h1>
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="bg-surface-container-lowest border border-outline-variant text-[13px] rounded-lg px-3 py-2.5 min-h-[44px] focus:ring-2 focus:ring-primary outline-none"
          >
            {RANGE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={handleExport}
            disabled={data.length === 0}
            className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg border border-primary text-primary text-[13px] font-semibold hover:bg-primary/5 transition-colors disabled:opacity-40"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">
                Total Income ({months}mo)
              </p>
              <h3 className="text-[22px] font-bold text-primary mt-1">
                {formatCurrency(totalIncome)}
              </h3>
            </div>
            <div className="bg-success/10 text-success p-2 rounded-lg">
              <TrendingUp size={20} />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">
                Delinquency Rate
              </p>
              <h3 className="text-[22px] font-bold text-error-red mt-1">
                {delinquencyRate}%
              </h3>
            </div>
            <div className="bg-error-red/10 text-error-red p-2 rounded-lg">
              <AlertTriangle size={20} />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[13px] text-surface-on-surface-variant">
                Properties Reporting
              </p>
              <h3 className="text-[22px] font-bold text-primary mt-1">{propertyCount}</h3>
            </div>
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <Building2 size={20} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <h3 className="text-[13px] font-bold text-on-surface mb-4">Income Trend</h3>
          {isLoading ? (
            <div className="h-64 bg-surface-container rounded-lg animate-pulse" />
          ) : trendData.length === 0 ? (
            <p className="text-center py-16 text-body-sm text-surface-on-surface-variant">
              No data yet.
            </p>
          ) : (
            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-outline-variant, #c4c6cf)"
                  />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Line
                    type="monotone"
                    dataKey="income"
                    stroke="#022448"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <h3 className="text-[13px] font-bold text-on-surface mb-4">
            Income by Property (latest month)
          </h3>
          {isLoading ? (
            <div className="h-64 bg-surface-container rounded-lg animate-pulse" />
          ) : byPropertyData.length === 0 ? (
            <p className="text-center py-16 text-body-sm text-surface-on-surface-variant">
              No data yet.
            </p>
          ) : (
            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={byPropertyData}
                  layout="vertical"
                  margin={{ left: 8, right: 16 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(v) => `$${v / 1000}k`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    width={110}
                  />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="income" fill="#2c6197" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
