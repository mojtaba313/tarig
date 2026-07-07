"use client";

import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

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
  primary: cn(
    "text-white border-0",
    "bg-(--accent) bg-linear-to-br from-(--accent)/80 via-(--accent) to-(--accent)/70",
    "shadow-lg shadow-(--accent)/30",
    "hover:shadow-xl hover:shadow-[0_5px_15px_var(--accent)]! hover:-translate-y-0.5",
    "dark:shadow-(--accent)",
    "dark:hover:shadow-(--accent)",
  ),
  secondary: cn(
    "text-(--text-primary)",
    "bg-(--glass-bg) backdrop-blur-xl backdrop-saturate-150",
    "border border-(--glass-border)",
    "shadow-sm shadow-(--glass-shadow)",
    "hover:bg-white/20 dark:hover:bg-white/10",
    "hover:shadow-md",
  ),
  ghost: cn(
    "text-(--text-primary) border border-transparent",
    "hover:bg-white/10 dark:hover:bg-white/5",
    "hover:shadow-sm",
  ),
  danger: cn(
    "text-white border-0",
    "bg-linear-to-br from-red-500 to-rose-600",
    "shadow-lg shadow-red-500/30",
    "hover:shadow-xl hover:shadow-red-500/40",
  ),
  glass: cn(
    "text-(--text-primary)",
    "bg-(--glass-bg) backdrop-blur-xl backdrop-saturate-150",
    "border border-(--glass-border)",
    "shadow-lg shadow-(--glass-shadow)",
    "hover:shadow-xl hover:shadow-(--glass-shadow)",
    "overflow-hidden",
  ),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs h-9 gap-1.5",
  md: "px-6 py-2.5 text-sm h-11 gap-2",
  lg: "px-8 py-3 text-base h-12 gap-2.5",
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
      ...props
    },
    ref,
  ) => {
    const isGlassVariant = variant === "glass";
    const isSecondaryVariant = variant === "secondary";
    const hasShimmer =
      variant === "primary" || variant === "secondary" || variant === "glass";

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
        className={cn(
          "group relative cursor-pointer inline-flex items-center justify-center rounded-2xl",
          "transition-all duration-300 ease-out font-bold tracking-wide",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--page-bg)",
          fullWidth ? "w-full" : "",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
      >
        {/* Shimmer effect for all glass-like variants */}
        {hasShimmer && (
          <span className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/20 to-transparent" />
          </span>
        )}

        {/* Gradient overlay for primary and danger */}
        {(variant === "primary" || variant === "danger") && (
          <span className="absolute inset-0 rounded-2xl bg-linear-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        )}

        {/* Glass corner highlights - only for glass variant */}
        {isGlassVariant && (
          <>
            <span className="absolute top-0 left-0 w-1/2 h-full bg-linear-to-br from-white/40 to-transparent to-50% rounded-tl-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <span className="absolute bottom-0 right-0 w-1/2 h-full bg-linear-to-tl from-white/40 to-transparent to-50% rounded-br-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </>
        )}

        {/* Glass edge highlight for glass and secondary */}
        {(isGlassVariant || isSecondaryVariant) && (
          <span className="absolute inset-0 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}

        {/* Loading or icon */}
        {loading ? (
          <svg
            className="animate-spin h-4 w-4 relative z-10"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : icon ? (
          <span className="flex items-center shrink-0 relative z-10">
            {icon}
          </span>
        ) : null}

        {/* Button text */}
        {children && <span className="relative z-10">{children}</span>}
      </button>
    );
  },
);

Button.displayName = "Button";
