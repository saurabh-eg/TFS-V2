"use client";

import { Toaster } from "sonner";

/**
 * ToastProvider Component
 * Provides toast notifications using sonner
 * Styled to match the dark theme
 */
export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#191a18",
          color: "#f6f7f7",
          border: "1px solid #282926",
        },
        classNames: {
          success: "!bg-green-900/50 !border-green-800",
          error: "!bg-red-900/50 !border-red-800",
          warning: "!bg-yellow-900/50 !border-yellow-800",
          info: "!bg-blue-900/50 !border-blue-800",
        },
      }}
      richColors
      closeButton
    />
  );
}

export default ToastProvider;
