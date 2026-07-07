"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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
    <span className={`relative inline-block text-center font-bold bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10 ${className || ""}`}>
      <span
        key={words[currentWordIndex]}
        className="inline-block"
      >
        {words[currentWordIndex].split("").map((letter, index) => (
          <motion.span
            key={index}
            className={`inline ${textClassName || ""}`}
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: index * 0.02, duration: animationDuration / 1000 }}
          >
            {letter}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
