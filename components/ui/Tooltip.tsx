"use client";

import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom" | "right" | "left";
  delay?: number;
  className?: string;
}

const posClasses: Record<string, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  right: "left-full top-1/2 -translate-y-1/2 mr-2",
  left: "right-full top-1/2 -translate-y-1/2 ml-2",
};

const arrowPos: Record<string, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-0 border-t-4",
  bottom: "bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-0 border-b-4",
  right: "right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-0 border-r-4",
  left: "left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-0 border-l-4",
};

const motionVariants = {
  top: { initial: { opacity: 0, y: 4, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } },
  bottom: { initial: { opacity: 0, y: -4, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } },
  right: { initial: { opacity: 0, x: -4, scale: 0.95 }, animate: { opacity: 1, x: 0, scale: 1 } },
  left: { initial: { opacity: 0, x: 4, scale: 0.95 }, animate: { opacity: 1, x: 0, scale: 1 } },
};

export function Tooltip({
  content,
  children,
  position = "top",
  delay = 300,
  className = "",
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = () => {
    timer.current = setTimeout(() => setVisible(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setVisible(false);
  };

  return (
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            className={`absolute z-50 pointer-events-none ${posClasses[position]}`}
            initial={motionVariants[position].initial}
            animate={motionVariants[position].animate}
            exit={motionVariants[position].initial}
            transition={{ duration: 0.15 }}
            role="tooltip"
          >
            <div
              className="glass px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap"
              style={{ color: "var(--text-primary)" }}
            >
              {content}
            </div>
            <div
              className={`absolute w-0 h-0 border-4 ${arrowPos[position]}`}
              style={{ borderColor: "var(--glass-border)" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
