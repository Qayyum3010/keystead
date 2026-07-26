import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

/**
 * Thin Keystead-branded wrapper over the shadcn `Button` primitive
 * (frontend/src/components/ui/button.tsx). Declares its own prop shape
 * against standard button attributes rather than deriving from the
 * primitive's inferred props, since Base UI's Props type doesn't extract
 * cleanly through React.ComponentProps.
 */
export type KeysteadVariant = "primary" | "secondary" | "ghost" | "destructive";

const variantClassMap: Record<KeysteadVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-container",
  secondary:
    "bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-container",
  ghost: "bg-transparent text-on-surface hover:bg-surface-container",
  destructive: "bg-error text-on-error hover:bg-error/90",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KeysteadVariant;
}

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <BaseButton
      className={cn(
        "text-label-md font-semibold rounded-lg active:scale-95 transition-transform",
        variantClassMap[variant],
        className,
      )}
      {...props}
    />
  );
}
