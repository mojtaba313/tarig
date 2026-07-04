"use client";

import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: { background: "var(--glass-bg)", color: "var(--text-primary)", borderColor: "var(--glass-border)" },
  success: { background: "rgba(34,197,94,0.12)", color: "rgb(34,197,94)", borderColor: "rgba(34,197,94,0.2)" },
  warning: { background: "rgba(234,179,8,0.12)", color: "rgb(234,179,8)", borderColor: "rgba(234,179,8,0.2)" },
  danger: { background: "rgba(239,68,68,0.12)", color: "rgb(239,68,68)", borderColor: "rgba(239,68,68,0.2)" },
  info: { background: "rgba(45,212,191,0.12)", color: "var(--accent)", borderColor: "rgba(45,212,191,0.2)" },
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-[9px]",
  md: "px-2.5 py-1 text-[10px]",
};

export function Badge({ children, variant = "default", size = "md", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-black border transition-all ${sizeClasses[size]} ${className}`}
      style={variantStyles[variant]}
    >
      {variant !== "default" && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: variantStyles[variant].color }}
        />
      )}
      {children}
    </span>
  );
}
