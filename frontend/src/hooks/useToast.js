import { useContext } from "react";
import { ToastContext } from "../Context/ToastContext";
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context.showToast;
}
