import { useState } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function TopNavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleLogout() {
    setMenuOpen(false);
    await logout();
    navigate("/login");
  }

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <div className="hidden md:flex items-center gap-2 text-surface-on-surface-variant bg-surface-container rounded-lg px-3 py-2 w-72">
        <Search size={16} />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-body-sm w-full placeholder:text-surface-on-surface-variant"
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        <ThemeToggle />

        <button
          aria-label="Notifications"
          className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container"
        >
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 min-h-[44px]"
          >
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
              {initials || "?"}
            </div>
            <ChevronDown
              size={16}
              className="hidden md:block text-surface-on-surface-variant"
            />
          </button>

          {menuOpen && (
            <div
              className={cn(
                "absolute right-0 mt-2 w-44 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-md py-1 z-30",
              )}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/settings/profile");
                }}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container text-error"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
