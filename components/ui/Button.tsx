"use client";

import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "glass";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const variantBase: Record<ButtonVariant, string> = {
  primary:
    "text-white border-0 shadow-lg shadow-(--accent)/15 hover:shadow-xl hover:shadow-(--accent)/25",
  secondary:
    "text-(--text-primary) border border-(--glass-border) hover:border-(--accent)/40",
  ghost:
    "text-(--text-primary) border border-transparent hover:bg-white/5",
  danger:
    "text-white border-0 shadow-lg shadow-red-500/15 hover:shadow-xl hover:shadow-red-500/25",
  glass:
    "text-(--text-primary) border border-(--glass-border) hover:border-(--accent)/40",
};

const variantBg: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: "linear-gradient(135deg, rgba(45,212,191,0.9), rgba(20,184,166,0.9))",
  },
  secondary: {
    background: "var(--glass-bg)",
    backdropFilter: "blur(8px) saturate(160%)",
  },
  ghost: {},
  danger: {
    background: "linear-gradient(135deg, rgba(239,68,68,0.85), rgba(220,38,38,0.85))",
  },
  glass: {
    background: "var(--glass-bg)",
    backdropFilter: "blur(12px) saturate(180%)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs h-9 gap-1.5",
  md: "px-5 py-2.5 text-sm h-11 gap-2",
  lg: "px-7 py-3 text-base h-12 gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      fullWidth = false,
      disabled,
      children,
      className = "",
      style,
      ...props
    },
    ref,
  ) => {
    const [hov, setHov] = useState(false);

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className={[
          "relative inline-flex items-center justify-center rounded-2xl",
          "transition-all duration-300 ease-out font-black",
          "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100",
          "active:scale-[0.96]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--page-bg)",
          "overflow-hidden isolate",
          fullWidth ? "w-full" : "",
          sizeClasses[size],
          variantBase[variant],
          className,
        ].join(" ")}
        style={{ ...variantBg[variant], ...style }}
        {...props}
      >
        {hov && !disabled && !loading && (
          <span
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{
              background:
                variant === "primary"
                  ? "linear-gradient(135deg, rgba(45,212,191,0.15), rgba(20,184,166,0.08))"
                  : variant === "danger"
                    ? "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0))"
                    : variant === "secondary"
                      ? "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0))"
                      : "rgba(255,255,255,0.04)",
            }}
          />
        )}

        {hov && variant === "glass" && !disabled && !loading && (
          <span
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{
              background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 45%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.25) 55%, transparent 70%)",
              animation: "shimmer-slide 0.6s ease-out",
            }}
          />
        )}

        {loading ? (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : icon ? (
          <span className="flex items-center shrink-0">{icon}</span>
        ) : null}
        {children && <span className="relative">{children}</span>}
      </button>
    );
  },
);

Button.displayName = "Button";
