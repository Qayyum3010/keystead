import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  FileText,
  CreditCard,
  Wrench,
  Users,
  IdCard,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/properties", label: "Properties", icon: Building2 },
  { to: "/leases", label: "Leases", icon: FileText },
  { to: "/payments", label: "Payments", icon: CreditCard },
  { to: "/maintenance", label: "Maintenance", icon: Wrench, badge: true },
  { to: "/tenants", label: "Tenants", icon: Users },
  { to: "/team", label: "Team", icon: IdCard },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

export default function SideNavBar() {
  return (
    <aside className="hidden md:flex flex-col h-screen w-64 sticky top-0 bg-primary py-6 shrink-0">
      <div className="px-6 mb-8 flex items-center gap-2">
        <Building2 className="text-on-primary" size={28} />
        <h1 className="text-headline-sm font-extrabold text-on-primary tracking-tight">
          Keystead
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all duration-200",
                isActive
                  ? "bg-primary-container text-on-primary border-l-4 border-primary-fixed"
                  : "text-on-primary-container hover:bg-primary-container/50 hover:text-on-primary",
              )
            }
          >
            <span className="flex items-center gap-3">
              <Icon size={20} className="shrink-0" />
              {label}
            </span>
            {badge && <span className="w-2 h-2 rounded-full bg-error animate-pulse" />}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
