"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  value?: string;
  onChange?: (id: string) => void;
  variant?: "underline" | "pills" | "glass";
  className?: string;
}

export function Tabs({
  tabs,
  defaultTab,
  value,
  onChange,
  variant = "underline",
  className = "",
}: TabsProps) {
  const [internalTab, setInternalTab] = useState(defaultTab || tabs[0]?.id || "");
  const activeTab = value ?? internalTab;

  const select = (id: string) => {
    setInternalTab(id);
    onChange?.(id);
  };

  const activeContent = tabs.find((t) => t.id === activeTab)?.content;

  return (
    <div className={className}>
      <div
        className={`flex gap-1 ${
          variant === "underline" ? "border-b" : ""
        }`}
        style={variant === "underline" ? { borderColor: "var(--glass-border)" } : undefined}
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              className={`
                relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold transition-all whitespace-nowrap
                ${tab.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                ${
                  variant === "pills" || variant === "glass"
                    ? `rounded-xl ${isActive ? "glass" : "hover:bg-white/5"}`
                    : "hover:opacity-80"
                }
              `}
              style={{
                color: isActive ? "var(--accent)" : "var(--text-secondary)",
              }}
              role="tab"
              aria-selected={isActive}
            >
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              {tab.label}
              {isActive && variant === "underline" && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="mt-4"
          role="tabpanel"
        >
          {activeContent}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
