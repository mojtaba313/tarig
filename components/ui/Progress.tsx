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
  success: "#22c55e",
  warning: "#eab308",
  danger: "#ef4444",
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
            <span className="text-xs font-bold text-(--text-primary)">
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-[11px] font-bold text-(--text-secondary)">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full rounded-full overflow-hidden bg-slate-500/15 ${sizeClasses[size]}`}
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
            className="absolute inset-0 w-full h-full animate-[progress-shimmer_2s_ease-in-out_infinite]"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
