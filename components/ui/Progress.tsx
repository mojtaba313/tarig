"use client";

interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md";
  variant?: "accent" | "success" | "warning" | "danger";
  className?: string;
}

const variantColors: Record<string, string> = {
  accent: "var(--accent)",
  success: "rgb(34,197,94)",
  warning: "rgb(234,179,8)",
  danger: "rgb(239,68,68)",
};

const sizeClasses: Record<string, string> = {
  sm: "h-1.5",
  md: "h-2.5",
};

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  variant = "accent",
  className = "",
}: ProgressProps) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-[11px] font-bold" style={{ color: "var(--text-secondary)" }}>
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full rounded-full overflow-hidden ${sizeClasses[size]}`}
        style={{ background: "rgba(100,116,139,0.15)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${variantColors[variant]}, ${variantColors[variant]}dd)`,
            boxShadow: `0 0 8px ${variantColors[variant]}40`,
          }}
        >
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
              animation: "progress-shimmer 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </div>
  );
}
