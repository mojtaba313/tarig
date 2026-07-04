"use client";

import { forwardRef, useState, type TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { label, error, helperText, fullWidth = false, className = "", disabled, id, rows = 4, ...props },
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
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
          onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
          className={[
            "w-full rounded-2xl px-4 py-2.5 text-sm transition-all duration-300 outline-none",
            "placeholder:font-medium resize-y min-h-[80px]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error
              ? "border-red-500/50 focus:border-red-500 focus:shadow-red-500/10"
              : "focus:border-(--accent) focus:shadow-(--accent)/10",
            "focus:shadow-lg focus:ring-1 focus:ring-(--accent)/20",
          ].join(" ")}
          style={{
            background: focused && !error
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
        {error && (
          <p className="text-[11px] font-medium mt-1.5 flex items-center gap-1" style={{ color: "rgb(239,68,68)" }}>
            <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0a6 6 0 100 12A6 6 0 006 0zm.5 3v3.5H5.5V3h1zM6 8.5a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="text-[11px] font-medium mt-1.5" style={{ color: "var(--text-secondary)" }}>
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
