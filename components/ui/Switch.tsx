"use client";

import { type InputHTMLAttributes, useId } from "react";

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export function Switch({ label, disabled, className = "", id, checked, ...props }: SwitchProps) {
  const uid = useId();
  const inputId = id || uid;

  return (
    <label
      htmlFor={inputId}
      className={`inline-flex items-center gap-3 cursor-pointer group ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      <div className="relative">
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        <div
          className="w-10 h-6 rounded-full transition-all duration-300
            peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) peer-focus-visible:ring-offset-2
            group-active:scale-95"
          style={{
            background: checked ? "var(--accent)" : "rgba(100, 116, 139, 0.2)",
            boxShadow: checked ? "0 0 12px rgba(45,212,191,0.3)" : "none",
          }}
        >
          <div
            className="w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300"
            style={{
              transform: checked ? "translateX(22px)" : "translateX(3px)",
              marginTop: "4px",
            }}
          />
        </div>
      </div>
      {label && (
        <span className="text-sm font-medium select-none transition-colors duration-200" style={{ color: "var(--text-primary)" }}>
          {label}
        </span>
      )}
    </label>
  );
}
