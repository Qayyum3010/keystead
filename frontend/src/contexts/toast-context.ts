import { createContext } from "react";

export type ToastVariant = "success" | "error" | "info";
export interface ToastContextValue {
  success: (msg: string) => void;
  error: (msg: string) => void;
  info: (msg: string) => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);
