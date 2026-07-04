"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "../glass";

interface Props {
  wrapperClassName?: string;
  imageClassName?: string;
}
const PageBackground = ({
  imageClassName = "",
  wrapperClassName = "",
}: Props) => {
  const { theme } = useTheme();

  return (
    <div
      className={cn(
        "fixed inset-0 w-full h-full pointer-events-none z-[-1] opacity-50",
        wrapperClassName,
      )}
      aria-hidden
    >
      <img
        src="/images/bg-dark.webp"
        alt=""
        className={cn(
          "w-full h-full object-cover transition-opacity duration-700",
          theme === "dark" ? "opacity-25" : "opacity-0",
          imageClassName,
        )}
      />
      <img
        src="/images/bg-light.webp"
        alt=""
        className={cn(
          "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
          theme === "light" ? "opacity-100" : "opacity-0",
          imageClassName,
        )}
      />
    </div>
  );
};

export default PageBackground;
