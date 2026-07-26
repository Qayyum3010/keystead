import { Info } from "lucide-react";

export interface InviteFormData {
  tenantFullName: string;
  tenantEmail: string;
}

interface StepInviteProps {
  data: InviteFormData;
  onChange: (data: InviteFormData) => void;
}

export default function StepInvite({ data, onChange }: StepInviteProps) {
  function set<K extends keyof InviteFormData>(key: K, value: InviteFormData[K]) {
    onChange({ ...data, [key]: value });
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div className="bg-brand-navy-light rounded-lg p-4 flex items-start gap-3">
        <Info className="text-primary shrink-0 mt-0.5" size={18} />
        <p className="text-body-sm text-on-surface leading-relaxed">
          Tenant invites go out when you create a lease for a unit, since a lease carries
          the rent terms the tenant needs to see. Enter their details here and we'll take
          you straight to Create Lease with this unit and tenant pre-filled — or skip this
          step and do it later from the unit page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="tenant-name"
          >
            Tenant Full Name
          </label>
          <input
            id="tenant-name"
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            placeholder="e.g. Marcus Reed"
            value={data.tenantFullName}
            onChange={(e) => set("tenantFullName", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label
            className="text-label-md text-surface-on-surface-variant"
            htmlFor="tenant-email"
          >
            Tenant Email
          </label>
          <input
            id="tenant-email"
            type="email"
            className="w-full h-11 min-h-[44px] px-4 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none text-body-md"
            placeholder="tenant@example.com"
            value={data.tenantEmail}
            onChange={(e) => set("tenantEmail", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
