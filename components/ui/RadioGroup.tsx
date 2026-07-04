"use client";

import { type InputHTMLAttributes, useId } from "react";

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

function Radio({ label, disabled, className = "", id, ...props }: RadioProps) {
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
          type="radio"
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <div
          className="w-5 h-5 rounded-full border-2 transition-all duration-250
            peer-checked:border-(--accent)
            peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) peer-focus-visible:ring-offset-2
            group-hover:border-(--accent)/70
            group-active:scale-90 flex items-center justify-center"
          style={{
            borderColor: props.checked ? undefined : "var(--glass-border)",
          }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full bg-(--accent)
              scale-0 peer-checked:scale-100 transition-transform duration-250"
          />
        </div>
      </div>
      <span className="text-sm font-medium select-none" style={{ color: "var(--text-primary)" }}>
        {label}
      </span>
    </label>
  );
}

interface RadioGroupProps {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  options: { value: string; label: string; disabled?: boolean }[];
  direction?: "horizontal" | "vertical";
  label?: string;
  error?: string;
}

export function RadioGroup({
  name,
  value,
  onChange,
  options,
  direction = "vertical",
  label,
  error,
}: RadioGroupProps) {
  return (
    <div>
      {label && (
        <p className="text-xs font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          {label}
        </p>
      )}
      <div
        className={`flex gap-4 ${direction === "vertical" ? "flex-col" : "flex-row flex-wrap"}`}
        role="radiogroup"
        aria-label={label}
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={name}
            label={opt.label}
            value={opt.value}
            checked={value === opt.value}
            disabled={opt.disabled}
            onChange={() => onChange?.(opt.value)}
          />
        ))}
      </div>
      {error && (
        <p className="text-[11px] font-medium mt-1" style={{ color: "rgb(239,68,68)" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export { Radio };
