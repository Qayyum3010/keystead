import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Wraps Input/Textarea/Select with a label + error message, since the
 * shadcn primitives themselves don't carry a label/error slot.
 */
export function FormField({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-label-md font-semibold text-on-surface">
        {label}
      </label>
      {children}
      {error && <p className="text-body-sm text-error">{error}</p>}
    </div>
  );
}
