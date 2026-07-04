"use client";

import { useState, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutside } from "../../hooks/useClickOutside";

interface DropdownItem {
  label: string;
  value: string;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
  danger?: boolean;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  onSelect?: (value: string) => void;
  align?: "start" | "end";
  className?: string;
}

export function Dropdown({ trigger, items, onSelect, align = "start", className = "" }: DropdownProps) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const ref = useClickOutside<HTMLDivElement>(close, open);

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className={`absolute z-40 mt-2 min-w-[180px] glass rounded-2xl overflow-hidden py-1 ${
              align === "end" ? "left-0" : "right-0"
            }`}
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            role="menu"
          >
            {items.map((item, i) =>
              item.divider ? (
                <div
                  key={`div-${i}`}
                  className="my-1 mx-3 h-px"
                  style={{ backgroundColor: "var(--glass-border)" }}
                />
              ) : (
                <button
                  key={item.value}
                  disabled={item.disabled}
                  onClick={() => { onSelect?.(item.value); close(); }}
                  className={`
                    w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-right
                    transition-colors
                    ${item.disabled ? "opacity-40 cursor-not-allowed" : "hover:bg-white/5 cursor-pointer"}
                  `}
                  style={{
                    color: item.danger ? "rgb(239,68,68)" : "var(--text-primary)",
                  }}
                  role="menuitem"
                >
                  {item.icon && <span className="w-4 h-4 shrink-0">{item.icon}</span>}
                  {item.label}
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
