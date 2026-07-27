import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { updateProfile, changePassword } from "@/lib/api/auth";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";

const SUB_NAV = [
  { label: "Account", path: "/settings/profile" },
  { label: "Notifications", path: "/settings/notifications" },
];

export default function AccountSettings() {
  const { user } = useAuth();
  const toast = useToast();
  const location = useLocation();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const initials = (user?.fullName ?? "?")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  async function handleProfileSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSavingProfile(true);
    try {
      await updateProfile({ fullName, phone: phone || undefined });
      toast.success("Profile updated.");
    } catch {
      toast.error("Couldn't update your profile.");
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match.");
      return;
    }
    setIsSavingPassword(true);
    try {
      await changePassword(newPassword);
      toast.success("Password changed.");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Couldn't change your password.");
    } finally {
      setIsSavingPassword(false);
    }
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-[1280px] mx-auto">
      <h1 className="text-[22px] md:text-[28px] font-bold text-primary mb-6">
        Account Settings
      </h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sub-nav: horizontal scrollable tab bar on mobile/tablet, vertical sidebar on desktop */}
        <nav
          aria-label="Account settings sections"
          className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-outline-variant pb-2 md:pb-0 md:pr-4"
        >
          {SUB_NAV.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? "page" : undefined}
                className={`px-4 py-2.5 min-h-[44px] flex items-center rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-primary text-on-primary"
                    : "text-surface-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1 space-y-6 min-w-0">
          <form
            onSubmit={handleProfileSubmit}
            className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 sm:p-6"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[22px]">
                {initials}
              </div>
              <div>
                <p className="font-bold text-[15px]">{user?.fullName}</p>
                <p className="text-[13px] text-surface-on-surface-variant">
                  {user?.email}
                </p>
              </div>
            </div>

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

            <button
              type="submit"
              disabled={isSavingProfile}
              className="mt-5 px-4 py-2.5 min-h-[44px] bg-primary text-on-primary font-semibold text-[13px] rounded-lg hover:bg-secondary transition-all disabled:opacity-50"
            >
              {isSavingProfile ? "Saving..." : "Save Changes"}
            </button>
          </form>

          <form
            onSubmit={handlePasswordSubmit}
            className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 sm:p-6"
          >
            <h3 className="text-[15px] font-bold text-primary mb-4">Change Password</h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-surface-on-surface-variant mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[44px] bg-surface-container-low border border-outline-variant rounded-lg text-[13px] focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isSavingPassword}
              className="mt-5 px-4 py-2.5 min-h-[44px] bg-primary text-on-primary font-semibold text-[13px] rounded-lg hover:bg-secondary transition-all disabled:opacity-50"
            >
              {isSavingPassword ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}