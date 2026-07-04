"use client";

import { useState, useEffect } from "react";

type Breakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

const queries: Record<Breakpoint, string> = {
  sm: "(min-width: 640px)",
  md: "(min-width: 768px)",
  lg: "(min-width: 1024px)",
  xl: "(min-width: 1280px)",
  "2xl": "(min-width: 1536px)",
};

export function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("lg");

  useEffect(() => {
    const check = () => {
      const entries = Object.entries(queries) as [Breakpoint, string][];
      for (let i = entries.length - 1; i >= 0; i--) {
        if (window.matchMedia(entries[i][1]).matches) {
          setBp(entries[i][0]);
          return;
        }
      }
      setBp("sm");
    };
    check();
    const mqls = Object.values(queries).map((q) => {
      const mql = window.matchMedia(q);
      mql.addEventListener("change", check);
      return mql;
    });
    return () =>
      mqls.forEach((mql) => mql.removeEventListener("change", check));
  }, []);

  return bp;
}

export function useIsMobile(): boolean {
  const bp = useBreakpoint();
  return bp === "sm" || bp === "md";
}
