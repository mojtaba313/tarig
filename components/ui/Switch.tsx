"use client";

import { type InputHTMLAttributes, useId } from "react";

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export function Switch({ label, disabled, className, id, checked, ...props }: SwitchProps) {
  const uid = useId();
  const inputId = id || uid;

  return (
    <label
      htmlFor={inputId}
      className={`inline-flex items-center gap-3 cursor-pointer group ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className || ""}`}
    >
      <div className="relative">
        <input id={inputId} type="checkbox" role="switch" disabled={disabled} checked={checked} className="peer sr-only" {...props} />
        <div
          className={[
            "w-10 h-6 rounded-full transition-all duration-300",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) peer-focus-visible:ring-offset-2",
            "group-active:scale-95",
            checked
              ? "bg-(--accent) shadow-[0_0_12px_rgba(45,212,191,0.3)]"
              : "bg-slate-500/20",
          ].join(" ")}
        >
          <div
            className="w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300 mt-[4px]"
            style={{
              transform: checked ? "translateX(22px)" : "translateX(3px)",
            }}
          />
        </div>
      </div>
      {label && <span className="text-sm font-medium select-none text-(--text-primary)">{label}</span>}
    </label>
  );
}
