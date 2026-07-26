import { useCallback, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { ToastContext, type ToastVariant } from "./toast-context";
import { Toast } from "@/components/ui/Toast";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = useCallback((message: string, variant: ToastVariant) => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const value: import("./toast-context").ToastContextValue = {
    success: (msg: string) => push(msg, "success"),
    error: (msg: string) => push(msg, "error"),
    info: (msg: string) => push(msg, "info"),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <Toast key={t.id} variant={t.variant}>
              {t.message}
            </Toast>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
