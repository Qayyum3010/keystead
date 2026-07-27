import { Link } from "react-router-dom";
import { Info, Download, Plus, CheckCircle2 } from "lucide-react";

// Mock data — 7.17.1 is desktop layout only, matching the design.
// Wiring to GET /leases/:id, the payment ledger, and the
// Terminate/Renew "..." menu is 7.17.2–7.17.3, next up.
const MOCK_LEASE = {
  tenantName: "Marcus Reed",
  unitNumber: "101",
  propertyName: "Maple Ridge Apartments",
  status: "Active",
  progressPercent: 58,
  startDate: "Jan 1, 2026",
  endDate: "Dec 31, 2026",
  monthlyRent: "$1,450.00",
  dueDay: "1st of each month",
  deposit: "$1,450.00",
  lateFee: "$50 flat, 5-day grace period",
  documentName: "Lease_Agreement_Unit101.pdf",
  documentSize: "284 KB",
  leaseId: "#KST-14402-26",
  ledger: [
    { date: "Jul 1, 2026", amount: "$1,450.00", type: "Rent", method: "Stripe (Card)" },
    { date: "Jun 1, 2026", amount: "$1,450.00", type: "Rent", method: "Cash" },
    { date: "May 1, 2026", amount: "$1,450.00", type: "Rent", method: "Stripe (ACH)" },
    { date: "Apr 1, 2026", amount: "$1,450.00", type: "Rent", method: "Check" },
  ],
};

export default function LeaseDetail() {
  const lease = MOCK_LEASE;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px] mb-6">
        <Link to="/leases" className="text-primary font-semibold hover:underline">
          Leases
        </Link>
        <span className="text-surface-on-surface-variant">/</span>
        <span className="text-surface-on-surface-variant">
          {lease.tenantName} — Unit {lease.unitNumber}
        </span>
      </nav>

      {/* Header block */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[18px]">
            {lease.tenantName
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[20px] font-bold text-primary">{lease.tenantName}</h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success/10 text-success text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                {lease.status}
              </span>
            </div>
            <p className="text-[13px] text-surface-on-surface-variant">
              Unit {lease.unitNumber} · {lease.propertyName}
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
              Lease Progress
            </p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-32 h-2 bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-success"
                  style={{ width: `${lease.progressPercent}%` }}
                />
              </div>
              <span className="text-[13px] font-semibold">{lease.progressPercent}%</span>
            </div>
          </div>
          <button className="h-10 px-4 rounded-lg border border-primary text-primary text-[13px] font-semibold hover:bg-primary/5 transition-colors">
            Edit Terms
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6">
        {/* Left column */}
        <div className="space-y-6">
          {/* Lease Terms card */}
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
                <p className="text-[14px] font-medium">{lease.startDate}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  End Date
                </p>
                <p className="text-[14px] font-medium">{lease.endDate}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Monthly Rent
                </p>
                <p className="text-[18px] font-bold text-primary">{lease.monthlyRent}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Due Day
                </p>
                <p className="text-[14px] font-medium">{lease.dueDay}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Deposit
                </p>
                <p className="text-[14px] font-medium">{lease.deposit}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-surface-on-surface-variant">
                  Late Fee
                </p>
                <p className="text-[14px] font-medium">{lease.lateFee}</p>
              </div>
            </div>
          </div>

          {/* Document card */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 md:p-6">
            <h3 className="text-[14px] font-bold text-primary mb-3">Lease Document</h3>
            <div className="flex items-center p-3 bg-surface-container-low rounded-lg border border-outline-variant/40">
              <div className="w-12 h-14 bg-white rounded shadow-sm flex items-center justify-center mr-3 shrink-0">
                <span className="text-[10px] font-bold text-error-red">PDF</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium truncate">{lease.documentName}</p>
                <p className="text-[12px] text-surface-on-surface-variant">
                  {lease.documentSize}
                </p>
              </div>
              <button className="ml-3 px-3 py-1.5 border border-primary text-primary text-[12px] font-semibold rounded-lg hover:bg-primary hover:text-on-primary transition-all flex items-center gap-1.5 shrink-0">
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
              <button className="px-3.5 py-2 bg-primary text-on-primary rounded-lg text-[13px] font-semibold flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all">
                <Plus size={16} />
                Record Payment
              </button>
            </div>

            <div className="bg-success/10 rounded-lg p-3 mb-4 flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-success shrink-0" />
              <p className="text-[13px] font-bold text-success">
                Current Balance: $0.00 — Paid in full
              </p>
            </div>

            <div className="overflow-x-auto flex-1">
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
                  {lease.ledger.map((row) => (
                    <tr
                      key={row.date}
                      className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors"
                    >
                      <td className="py-2.5">{row.date}</td>
                      <td className="py-2.5 text-right font-bold text-primary">
                        {row.amount}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="bg-surface-container px-2 py-0.5 rounded text-[11px]">
                          {row.type}
                        </span>
                      </td>
                      <td className="py-2.5 text-surface-on-surface-variant">
                        {row.method}
                      </td>
                      <td className="py-2.5 text-right">
                        <span className="px-2 py-0.5 bg-success/10 text-success text-[11px] font-bold rounded-full">
                          Paid
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-3 flex justify-center">
                <button className="text-[13px] text-secondary hover:text-primary font-semibold transition-colors">
                  View All History
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-[12px] text-surface-on-surface-variant pt-8">
        Lease ID: {lease.leaseId}
      </p>
    </div>
  );
}
