import { NavLink } from "react-router-dom";
import { Home, FileText, CreditCard, Wrench, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/portal", label: "Home", icon: Home, end: true },
  { to: "/portal/lease", label: "Lease", icon: FileText },
  { to: "/portal/payments", label: "Payments", icon: CreditCard },
  { to: "/portal/maintenance", label: "Repairs", icon: Wrench },
  { to: "/portal/settings", label: "More", icon: MoreHorizontal },
];

export default function TenantBottomTabBar() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest border-t border-outline-variant flex items-stretch z-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] text-label-sm",
              isActive ? "text-primary" : "text-surface-on-surface-variant",
            )
          }
        >
          <Icon size={22} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
