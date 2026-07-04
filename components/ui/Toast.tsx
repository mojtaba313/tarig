"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastCtx {
  toast: (t: Omit<Toast, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastCtx>({
  toast: () => {},
  dismiss: () => {},
});

export const useToast = () => useContext(ToastContext);

const icons: Record<ToastType, ReactNode> = {
  success: <CheckCircle className="w-5 h-5" />,
  error: <AlertCircle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
};

const iconColors: Record<ToastType, string> = {
  success: "rgb(34,197,94)",
  error: "rgb(239,68,68)",
  info: "rgb(59,130,246)",
  warning: "rgb(234,179,8)",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const duration = t.duration ?? 4000;
      const item: Toast = { ...t, id, duration };
      setToasts((prev) => [...prev, item]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}

      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 pointer-events-none"
        style={{ maxWidth: "420px", width: "calc(100% - 2rem)" }}
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="glass rounded-2xl px-4 py-3.5 flex items-start gap-3 pointer-events-auto shadow-xl"
              style={{ borderColor: `${iconColors[t.type]}40` }}
            >
              <span className="shrink-0 mt-0.5" style={{ color: iconColors[t.type] }}>
                {icons[t.type]}
              </span>
              <div className="flex-1 min-w-0">
                {t.title && (
                  <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    {t.title}
                  </p>
                )}
                <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  {t.message}
                </p>
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="p-0.5 rounded-lg hover:bg-white/5 transition-colors shrink-0"
                style={{ color: "var(--text-secondary)" }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
