"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, fullWidth, className, disabled, id, rows = 4, ...props }, ref) => {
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
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          className={[
            "w-full rounded-2xl px-4 py-2.5 text-sm transition-all duration-300 outline-none",
            "placeholder:font-medium resize-y min-h-[80px]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "bg-(--glass-bg) backdrop-blur-sm border-2 text-(--text-primary)",
            error
              ? "border-red-500/40 focus:border-red-500/60"
              : "border-(--glass-border) focus:border-(--accent)/50 focus:bg-(--accent)/[0.03]",
            "focus:shadow-lg",
          ].join(" ")}
          {...props}
        />
        {error && (
          <p className="text-[11px] font-medium mt-1.5 flex items-center gap-1 text-red-500">
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0a6 6 0 100 12A6 6 0 006 0zm.5 3v3.5H5.5V3h1zM6 8.5a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="text-[11px] font-medium mt-1.5 text-(--text-secondary)">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
