"use client";

import { type InputHTMLAttributes, useId } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export function Checkbox({ label, disabled, className = "", id, ...props }: CheckboxProps) {
  const uid = useId();
  const inputId = id || uid;

  return (
    <label
      htmlFor={inputId}
      className={`inline-flex items-center gap-2.5 cursor-pointer group ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      <div className="relative flex items-center justify-center">
        <input
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <div
          className="w-5 h-5 rounded-lg border-2 transition-all duration-250
            peer-checked:border-(--accent) peer-checked:bg-(--accent)
            peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) peer-focus-visible:ring-offset-2
            group-hover:border-(--accent)/70
            group-active:scale-90"
          style={{
            borderColor: props.checked ? undefined : "var(--glass-border)",
          }}
        />
        <svg
          className="absolute w-3 h-3 text-white pointer-events-none
            opacity-0 peer-checked:opacity-100 transition-all duration-250
            scale-0 peer-checked:scale-100"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6l3 3 5-5" />
        </svg>
      </div>
      <span className="text-sm font-medium select-none" style={{ color: "var(--text-primary)" }}>
        {label}
      </span>
    </label>
  );
}
