import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToastVariant } from "@/contexts/toast-context";
import { slideUpVariants } from "@/lib/motionVariants";

const styles: Record<ToastVariant, { bg: string; icon: ReactNode }> = {
  success: {
    bg: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    icon: <CheckCircle2 size={18} />,
  },
  error: {
    bg: "bg-error-container text-on-error-container",
    icon: <XCircle size={18} />,
  },
  info: {
    bg: "bg-secondary-fixed text-on-secondary-fixed-variant",
    icon: <Info size={18} />,
  },
};

export function Toast({
  variant,
  children,
}: {
  variant: ToastVariant;
  children: ReactNode;
}) {
  const s = styles[variant];
  return (
    <motion.div
      layout
      initial="initial"
      animate="animate"
      exit="exit"
      variants={slideUpVariants}
      className={cn(
        "flex items-center gap-2 px-4 py-3 rounded-lg shadow-md text-label-md font-semibold min-w-64",
        s.bg,
      )}
    >
      {s.icon}
      {children}
    </motion.div>
  );
}
