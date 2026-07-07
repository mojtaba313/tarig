"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      className="relative"
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
      >
        <div
          className="h-full w-full animate-[page-shine_1.2s_ease-in-out_forwards]"
          style={{
            background:
              "linear-gradient(105deg, transparent 0%, var(--shine-color) 45%, var(--shine-color) 55%, transparent 100%)",
          }}
        />
      </motion.div>
      {children}
    </motion.div>
  );
}
