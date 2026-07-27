import { Plus } from "lucide-react";

// Mock data — 7.20.1 is desktop layout only, matching the design.
// Wiring to GET /maintenance-requests?propertyId=&unitId=&status= is 7.20.2,
// next up; responsive pass is 7.20.3.
const MOCK_TICKETS = [
  {
    title: "Leaking kitchen faucet",
    unit: "Maple Ridge · 204",
    tenant: "Elena Vasquez",
    priority: "Urgent",
    status: "Open",
    submitted: "Jul 14, 2026",
    photoCount: 2,
  },
  {
    title: "AC not cooling properly",
    unit: "Sunset Villas · 12",
    tenant: "Priya Nair",
    priority: "High",
    status: "In Progress",
    submitted: "Jul 12, 2026",
    photoCount: 0,
  },
  {
    title: "Broken mailbox lock",
    unit: "Maple Ridge · 101",
    tenant: "Marcus Reed",
    priority: "Low",
    status: "Open",
    submitted: "Jul 10, 2026",
    photoCount: 0,
  },
  {
    title: "Squeaky bedroom door",
    unit: "Maple Ridge · 202",
    tenant: "David Kim",
    priority: "Low",
    status: "Resolved",
    submitted: "Jul 5, 2026",
    photoCount: 0,
  },
  {
    title: "Dishwasher not draining",
    unit: "Oakwood Duplex · A",
    tenant: "Jonathan Blake",
    priority: "Medium",
    status: "Resolved",
    submitted: "Jun 28, 2026",
    photoCount: 0,
  },
] as const;

const PRIORITY_STYLES: Record<string, string> = {
  Urgent: "bg-error-red/10 text-error-red",
  High: "bg-warning-amber/10 text-warning-amber",
  Medium: "bg-warning-amber/10 text-warning-amber",
  Low: "bg-surface-container text-surface-on-surface-variant",
};

const STATUS_STYLES: Record<string, string> = {
  Open: "border border-outline-variant text-surface-on-surface-variant",
  "In Progress": "bg-secondary/10 text-secondary border border-secondary/20",
  Resolved: "bg-success/10 text-success",
  Closed: "bg-surface-container text-surface-on-surface-variant",
};

export default function MaintenanceQueue() {
  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <h1 className="text-[22px] md:text-[28px] font-bold text-primary">Maintenance</h1>
        <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 active:scale-95 transition-all">
          <Plus size={16} />
          New Request
        </button>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          <button className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-lg text-[13px] font-medium hover:border-primary transition-colors">
            All Properties
          </button>
          <button className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-lg text-[13px] font-medium hover:border-primary transition-colors">
            All Priorities
          </button>
          <div className="flex bg-surface-container-low rounded-full p-1 border border-outline-variant/50">
            {["All", "Open", "In Progress", "Resolved", "Closed"].map((label, i) => (
              <button
                key={label}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                  i === 0
                    ? "bg-primary text-on-primary"
                    : "text-surface-on-surface-variant hover:text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden mb-6">
        <table className="w-full text-left">
          <thead className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold text-surface-on-surface-variant uppercase tracking-wide">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Unit / Property</th>
              <th className="px-5 py-3">Tenant</th>
              <th className="px-5 py-3">Priority</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {MOCK_TICKETS.map((t) => (
              <tr
                key={t.title}
                className="hover:bg-surface-container-low cursor-pointer transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-primary">
                      {t.title}
                    </span>
                    {t.photoCount > 0 && (
                      <span className="flex items-center gap-1 bg-surface-container px-1.5 py-0.5 rounded text-[10px] font-bold text-surface-on-surface-variant">
                        {t.photoCount}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                  {t.unit}
                </td>
                <td className="px-5 py-3 text-[13px]">{t.tenant}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${PRIORITY_STYLES[t.priority]}`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLES[t.status]}`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-[13px] text-surface-on-surface-variant">
                  {t.submitted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-3 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between">
          <span className="text-[12px] text-surface-on-surface-variant">
            Showing 5 of 48 requests
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold px-2">Page 1 of 10</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Open Cases
          </p>
          <p className="text-[22px] font-bold text-primary">12</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            In Progress
          </p>
          <p className="text-[22px] font-bold text-secondary">8</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Avg Resolution Time
          </p>
          <p className="text-[22px] font-bold text-success">2.4 Days</p>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/50">
          <p className="text-[11px] font-bold text-surface-on-surface-variant uppercase mb-1">
            Tenant Satisfaction
          </p>
          <p className="text-[22px] font-bold text-primary">4.8 ★</p>
        </div>
      </div>
    </div>
  );
}
