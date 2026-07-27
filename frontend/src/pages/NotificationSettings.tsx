import { useEffect, useState } from "react";
import {
  getNotificationPreferences,
  updateNotificationPreferences,
  type NotificationPreferences,
} from "@/lib/api/notifications";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

const CATEGORY_TOGGLES: {
  key: keyof Omit<NotificationPreferences, "masterEmail">;
  label: string;
  description: string;
}[] = [
  {
    key: "rentReminders",
    label: "Rent reminders",
    description: "Upcoming and overdue rent notices.",
  },
  {
    key: "paymentReceipts",
    label: "Payment receipts",
    description: "Confirmation when a payment is recorded.",
  },
  {
    key: "maintenanceUpdates",
    label: "Maintenance updates",
    description: "New tickets, comments, and status changes.",
  },
  {
    key: "leaseExpiry",
    label: "Lease expiry alerts",
    description: "Reminders as a lease approaches its end date.",
  },
  {
    key: "teamInvites",
    label: "Team invites",
    description: "Property manager invite and access changes.",
  },
];

function ToggleSwitch({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-7 min-w-[44px] min-h-[28px] rounded-full transition-colors shrink-0 disabled:opacity-50 ${
        checked ? "bg-primary" : "bg-outline-variant"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-surface-container-lowest shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function NotificationSettings() {
  const toast = useToast();
  const [prefs, setPrefs] = useState<NotificationPreferences | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { preferences } = await getNotificationPreferences();
        if (!cancelled) setPrefs(preferences);
      } catch {
        if (!cancelled) toast.error("Couldn't load notification settings.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleToggle(key: keyof NotificationPreferences, value: boolean) {
    if (!prefs) return;
    const previous = prefs;
    setPrefs({ ...prefs, [key]: value });
    setSavingKey(key);
    try {
      const { preferences } = await updateNotificationPreferences({ [key]: value });
      setPrefs(preferences);
    } catch {
      setPrefs(previous);
      toast.error("Couldn't save that change.");
    } finally {
      setSavingKey(null);
    }
  }

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-[720px] mx-auto space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!prefs) {
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-[720px] mx-auto text-body-sm text-surface-on-surface-variant">
        Couldn't load notification settings. Please refresh and try again.
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[720px] mx-auto">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-6">
        Notification Settings
      </h1>

      {/* Master toggle */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 sm:p-6 mb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-bold text-[15px]">Email notifications</p>
            <p className="text-[13px] text-surface-on-surface-variant mt-0.5">
              Turn off to stop all email notifications, regardless of the categories
              below.
            </p>
          </div>
          <ToggleSwitch
            label="Email notifications"
            checked={prefs.masterEmail}
            disabled={savingKey === "masterEmail"}
            onChange={(v) => handleToggle("masterEmail", v)}
          />
        </div>
      </div>

      {/* Category toggles — single column at every breakpoint */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant divide-y divide-outline-variant">
        {CATEGORY_TOGGLES.map((item) => (
          <div
            key={item.key}
            className={`flex items-start justify-between gap-4 p-5 sm:p-6 transition-opacity ${
              prefs.masterEmail ? "" : "opacity-50"
            }`}
          >
            <div className="min-w-0">
              <p className="font-semibold text-[13px] sm:text-[14px]">{item.label}</p>
              <p className="text-[12px] sm:text-[13px] text-surface-on-surface-variant mt-0.5">
                {item.description}
              </p>
            </div>
            <ToggleSwitch
              label={item.label}
              checked={prefs[item.key]}
              disabled={!prefs.masterEmail || savingKey === item.key}
              onChange={(v) => handleToggle(item.key, v)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
