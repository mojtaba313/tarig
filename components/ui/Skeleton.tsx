"use client";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular" | "rounded";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className = "",
  variant = "text",
  width,
  height,
}: SkeletonProps) {
  const variantClasses: Record<string, string> = {
    text: "h-4 w-full rounded-md",
    circular: "rounded-full",
    rectangular: "rounded-none",
    rounded: "rounded-2xl",
  };

  return (
    <div
      className={`bg-(--glass-bg) border border-(--glass-border) animate-pulse ${variantClasses[variant]} ${className}`}
      style={{
        width: width ?? (variant === "circular" ? 40 : undefined),
        height: height ?? (variant === "circular" ? 40 : undefined),
        aspectRatio: variant === "circular" ? "1" : undefined,
      }}
    />
  );
}

export function SkeletonGroup({
  count = 3,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton variant="circular" width={36} height={36} />
          <div className="flex-1 space-y-2">
            <Skeleton className="w-3/4" />
            <Skeleton className="w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
