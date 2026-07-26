import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors",
        className,
      )}
    >
      <Sun
        size={20}
        className={cn(
          "absolute transition-all duration-200",
          isDark ? "opacity-0 -rotate-90 scale-50" : "opacity-100 rotate-0 scale-100",
        )}
      />
      <Moon
        size={20}
        className={cn(
          "absolute transition-all duration-200",
          isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50",
        )}
      />
    </button>
  );
}
