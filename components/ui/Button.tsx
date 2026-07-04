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

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "text-white shadow-lg shadow-(--accent)/15 hover:shadow-xl hover:shadow-(--accent)/25",
  secondary:
    "text-(--text-primary) border border-(--glass-border) hover:border-(--accent)/40",
  ghost:
    "text-(--text-primary) border border-transparent hover:bg-white/5",
  danger:
    "text-white shadow-lg shadow-red-500/15 hover:shadow-xl hover:shadow-red-500/25",
  glass:
    "text-(--text-primary) border border-(--glass-border) hover:border-(--accent)/40",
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
    const isGlass = variant === "glass";
    const isPrimary = variant === "primary";

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        onMouseEnter={() => {}}
        onMouseLeave={() => {}}
        className={[
          "relative inline-flex items-center justify-center rounded-2xl",
          "transition-all duration-300 ease-out font-black",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "active:scale-[0.96]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--page-bg)",
          "overflow-hidden isolate",
          fullWidth ? "w-full" : "",
          sizeClasses[size],
          variantClasses[variant],
          className,
        ].join(" ")}
        style={style}
        {...props}
      >
        {loading ? (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : icon ? (
          <span className="flex items-center shrink-0">{icon}</span>
        ) : null}

        {isGlass && (
          <style dangerouslySetInnerHTML={{ __html: `
            button:hover::after {
              content: '';
              position: absolute;
              inset: 0;
              border-radius: inherit;
              background: linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 45%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.25) 55%, transparent 70%);
              animation: shimmer-slide 0.6s ease-out;
              pointer-events: none;
            }
          ` }} />
        )}

        {isPrimary && (
          <style dangerouslySetInnerHTML={{ __html: `
            button:hover::after {
              content: '';
              position: absolute;
              inset: 0;
              border-radius: inherit;
              background: linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0));
              animation: shimmer-slide 0.6s ease-out;
              pointer-events: none;
            }
          ` }} />
        )}

        {children && <span className="relative">{children}</span>}
      </button>
    );
  },
);

Button.displayName = "Button";
