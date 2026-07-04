"use client";

import { useTheme } from "../../components/glass";

const HeroBackground = () => {
  const { theme } = useTheme();

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none z-[-1] mask-[linear-gradient(to_bottom,black_90%,transparent)]"
      aria-hidden
    >
      <img
        src="/images/hero-dark.webp"
        alt=""
        className={`w-full h-full object-cover object-left transition-opacity duration-700 ${
          theme === "dark" ? "" : "opacity-0"
        }`}
      />
      <img
        src="/images/hero-light.webp"
        alt=""
        className={`absolute inset-0 w-full h-full object-cover object-left transition-opacity duration-700 ${
          theme === "light" ? "" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default HeroBackground;
