"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-xs h-9",
  md: "px-4 py-2.5 text-sm h-11",
  lg: "px-5 py-3 text-base h-12",
};

const iconSize: Record<string, string> = {
  sm: "w-4 h-4", md: "w-4 h-4", lg: "w-5 h-5",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, size = "md", fullWidth, className, disabled, id, ...props }, ref) => {
    const inputId = id || label?.replace(/\s+/g, "-").toLowerCase();

    return (
      <div className={`group ${fullWidth ? "w-full" : ""} ${className || ""}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-bold mb-1.5 transition-colors duration-200 text-(--text-primary) group-focus-within:text-(--accent)"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none transition-colors duration-200 text-(--text-secondary) group-focus-within:text-(--accent)">
              <span className={iconSize[size]}>{icon}</span>
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            className={[
              "w-full rounded-2xl text-sm transition-all duration-300 outline-none",
              "placeholder:font-medium disabled:opacity-50 disabled:cursor-not-allowed",
              "bg-(--glass-bg) backdrop-blur-sm border-2 text-(--text-primary)",
              error
                ? "border-red-500/40 focus:border-red-500/60"
                : "border-(--glass-border) focus:border-(--accent) focus:bg-(--accent)/5",
              "focus:shadow-lg",
              sizeStyles[size],
              icon ? "pr-10" : "",
            ].join(" ")}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="text-[11px] font-medium mt-1.5 flex items-center gap-1 text-red-500">
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0a6 6 0 100 12A6 6 0 006 0zm.5 3v3.5H5.5V3h1zM6 8.5a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="text-[11px] font-medium mt-1.5 text-(--text-secondary)">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
