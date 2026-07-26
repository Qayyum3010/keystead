import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const LINKS = [
  { to: "/portal", label: "Home", end: true },
  { to: "/portal/lease", label: "Lease" },
  { to: "/portal/payments", label: "Payments" },
  { to: "/portal/maintenance", label: "Maintenance" },
];

export default function TenantTopNav() {
  const { user } = useAuth();
  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="hidden md:flex items-center h-16 px-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-20">
      <span className="font-extrabold text-headline-sm text-primary">Keystead</span>

      <nav className="flex items-center gap-6 ml-10">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "text-label-md font-semibold",
                isActive
                  ? "text-primary"
                  : "text-surface-on-surface-variant hover:text-primary",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-semibold">
          {initials || "?"}
        </div>
      </div>
    </header>
  );
}
