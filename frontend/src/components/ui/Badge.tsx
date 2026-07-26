import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "error" | "neutral";

const variantClassMap: Record<BadgeVariant, string> = {
  success: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
  warning: "bg-[#fdecd2] text-[#7a4d0f]",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-surface-container text-surface-on-surface-variant",
};

export function Badge({
  variant = "neutral",
  children,
}: {
  variant?: BadgeVariant;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-label-sm font-semibold uppercase tracking-wide",
        variantClassMap[variant],
      )}
    >
      {children}
    </span>
  );
}
