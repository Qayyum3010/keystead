import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-outline-variant bg-surface-container-lowest">
      <table className="w-full text-body-sm">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-surface-container-low">{children}</thead>;
}

export function TableRow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <tr className={cn("border-b border-outline-variant last:border-0", className)}>
      {children}
    </tr>
  );
}

export function TableCell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <td className={cn("px-4 py-3 text-on-surface", className)}>{children}</td>;
}

export function TableHeaderCell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <th
      className={cn(
        "px-4 py-3 text-left text-label-sm font-semibold text-surface-on-surface-variant uppercase",
        className,
      )}
    >
      {children}
    </th>
  );
}
