import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "@/lib/api/auth";
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "@/lib/api/notifications";
import { useToast } from "@/hooks/useToast";
import { Skeleton } from "@/components/ui/Skeleton";

export default function TenantAccountSettings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState("");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");
  const [masterEmail, setMasterEmail] = useState(true);

  const [isLoading, setIsLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingToggle, setIsSavingToggle] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { preferences } = await getNotificationPreferences();
        if (!cancelled) setMasterEmail(preferences.masterEmail);
        // fullName/phone/emergency contact come from the auth user object
        // already populated by AuthContext — no extra fetch needed for those.
      } catch {
        if (!cancelled) toast.error("Couldn't load your settings.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleProfileSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSavingProfile(true);
    try {
      await updateProfile({
        fullName,
        phone: phone || undefined,
        emergencyContactName: emergencyContactName || undefined,
        emergencyContactPhone: emergencyContactPhone || undefined,
      });
      toast.success("Settings saved.");
    } catch {
      toast.error("Couldn't save your changes.");
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handleToggleEmail(value: boolean) {
    const previous = masterEmail;
    setMasterEmail(value);
    setIsSavingToggle(true);
    try {
      await updateNotificationPreferences({ masterEmail: value });
    } catch {
      setMasterEmail(previous);
      toast.error("Couldn't update notification setting.");
    } finally {
      setIsSavingToggle(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  // Already mobile-first single column — max-width centers it on desktop.
  if (isLoading) {
    return (
      <div className="max-w-[560px] mx-auto space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-[560px] mx-auto p-4 sm:p-0">
      <h1 className="text-[22px] font-bold text-primary mb-6">Account Settings</h1>

      <form onSubmit={handleProfileSubmit}>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
          <h2 className="text-[15px] font-bold text-primary mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                Full Name
              </label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                Phone
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 555-5555"
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
          <h2 className="text-[15px] font-bold text-primary mb-4">Emergency Contact</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                Name
              </label>
              <input
                value={emergencyContactName}
                onChange={(e) => setEmergencyContactName(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                Phone
              </label>
              <input
                value={emergencyContactPhone}
                onChange={(e) => setEmergencyContactPhone(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSavingProfile}
          className="w-full h-11 rounded-lg bg-primary text-on-primary font-semibold text-[13px] hover:bg-secondary transition-colors disabled:opacity-50 mb-4"
        >
          {isSavingProfile ? "Saving..." : "Save Changes"}
        </button>
      </form>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-semibold text-on-surface">
              Email notifications
            </p>
            <p className="text-[12px] text-surface-on-surface-variant mt-0.5">
              Full category controls live in Notification Settings.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={masterEmail}
            disabled={isSavingToggle}
            onClick={() => handleToggleEmail(!masterEmail)}
            className={`relative w-12 h-7 min-w-[44px] min-h-[28px] rounded-full transition-colors shrink-0 disabled:opacity-50 ${
              masterEmail ? "bg-primary" : "bg-outline-variant"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-surface-container-lowest shadow transition-transform ${
                masterEmail ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="w-full h-11 rounded-lg border border-error-red/30 text-error-red font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-error-red/5 transition-colors"
      >
        <LogOut size={16} />
        Log Out
      </button>
    </div>
  );
}
