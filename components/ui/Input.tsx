"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const sizeClasses: Record<string, string> = {
  sm: "px-3 py-1.5 text-xs h-9",
  md: "px-4 py-2.5 text-sm h-11",
  lg: "px-5 py-3 text-base h-12",
};

const iconSize: Record<string, string> = {
  sm: "w-4 h-4",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      icon,
      size = "md",
      fullWidth = false,
      className = "",
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);
    const inputId = id || label?.replace(/\s+/g, "-").toLowerCase();

    return (
      <div className={`${fullWidth ? "w-full" : ""} ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-bold mb-1.5 transition-colors duration-200"
            style={{ color: focused ? "var(--accent)" : "var(--text-primary)" }}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span
              className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none transition-colors duration-200"
              style={{ color: focused ? "var(--accent)" : "var(--text-secondary)" }}
            >
              <span className={iconSize[size]}>{icon}</span>
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
            onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
            className={[
              "w-full rounded-2xl text-sm transition-all duration-300 outline-none",
              "placeholder:font-medium",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              icon ? "pr-10" : "",
              sizeClasses[size],
              error
                ? "border-red-500/50 focus:border-red-500 focus:shadow-red-500/10"
                : "focus:border-(--accent) focus:shadow-(--accent)/10",
              "focus:shadow-lg focus:ring-1 focus:ring-(--accent)/20",
            ].join(" ")}
            style={{
              background: disabled
                ? "var(--glass-bg)"
                : focused && !error
                  ? "rgba(45,212,191,0.03)"
                  : "var(--glass-bg)",
              color: "var(--text-primary)",
              border: error
                ? focused ? "2px solid rgba(239,68,68,0.6)" : "1px solid rgba(239,68,68,0.4)"
                : focused
                  ? "2px solid rgba(45,212,191,0.5)"
                  : "1px solid var(--glass-border)",
              backdropFilter: "blur(8px) saturate(160%)",
            }}
            {...props}
          />
        </div>
        {error && (
          <p
            id={`${inputId}-error`}
            className="text-[11px] font-medium mt-1.5 flex items-center gap-1"
            style={{ color: "rgb(239,68,68)" }}
          >
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0a6 6 0 100 12A6 6 0 006 0zm.5 3v3.5H5.5V3h1zM6 8.5a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="text-[11px] font-medium mt-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
