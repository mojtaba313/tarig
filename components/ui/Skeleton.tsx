const variantClasses: Record<string, string> = {
  text: "h-4 w-full rounded-md",
  circular: "rounded-full aspect-1",
  rectangular: "rounded-none",
  rounded: "h-4 rounded-2xl",
};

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
  return (
    <div
      className={`bg-(--glass-bg) border border-(--glass-border) animate-pulse ${variantClasses[variant]} ${className}`}
      style={
        width || height
          ? { width, height }
          : undefined
      }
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
