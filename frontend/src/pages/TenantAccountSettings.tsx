import { useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function TenantAccountSettings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState("");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  // Desktop layout only — wiring (7.38.2) connects this to the profile
  // update endpoint; emergency contact fields have no backend field yet
  // (see Section 16), so this subtask is UI-only for those two inputs.
  return (
    <div className="max-w-[560px] mx-auto p-4 sm:p-0">
      <h1 className="text-[22px] font-bold text-primary mb-6">Account Settings</h1>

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
            aria-checked={emailNotifications}
            onClick={() => setEmailNotifications((v) => !v)}
            className={`relative w-12 h-7 min-w-[44px] min-h-[28px] rounded-full transition-colors shrink-0 ${
              emailNotifications ? "bg-primary" : "bg-outline-variant"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-surface-container-lowest shadow transition-transform ${
                emailNotifications ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="w-full h-11 rounded-lg border border-error/30 text-error font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-error/5 transition-colors"
      >
        <LogOut size={16} />
        Log Out
      </button>
    </div>
  );
}
