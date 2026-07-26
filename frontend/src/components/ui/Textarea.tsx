import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  error?: boolean;
}

export function Textarea({ className, error, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-h-24 rounded-md border border-input bg-transparent px-2.5 py-2 text-body-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-surface-on-surface-variant focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        error && "border-error focus-visible:ring-error/20 focus-visible:border-error",
        className,
      )}
      {...props}
    />
  );
}
