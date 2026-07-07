"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BorderLight } from "../glass";

interface ContainerTextFlipProps {
  words?: string[];
  interval?: number;
  className?: string;
  textClassName?: string;
  animationDuration?: number;
}

export function ContainerTextFlip({
  words = ["better", "modern", "beautiful", "awesome"],
  interval = 3000,
  className,
  textClassName,
  animationDuration = 700,
}: ContainerTextFlipProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);
    return () => clearInterval(intervalId);
  }, [words, interval]);

  return (
    <motion.span
      layout
      className={`relative inline-block text-center font-bold bg-(--accent)/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-(--accent)/20 ${className || ""}`}
    >
      <motion.span
        key={words[currentWordIndex]}
        className="inline-block"
        layout
      >
        {words[currentWordIndex].split("").map((letter, index) => (
          <motion.span
            key={index}
            className={`inline ${textClassName || ""}`}
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{
              delay: index * 0.02,
              duration: animationDuration / 1000,
            }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.span>

      <BorderLight place="bottom" />
    </motion.span>
  );
}