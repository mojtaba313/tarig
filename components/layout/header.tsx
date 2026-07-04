"use client";

import { useState, useEffect } from "react";
import { Search, User } from "lucide-react";
import { BorderLight, CornerLight, Glass, ThemeToggle } from "../glass";
import { cn } from "@/lib/utils";
import PageBackground from "./page-background";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full h-20 lg:h-24">
      <div
        className={cn(
          "absolute left-1/2 -translate-x-1/2 flex items-center justify-between transition-all duration-400 ease-out border",
          scrolled
            ? "max-w-6xl border-(--glass-border) top-2 w-[calc(100%-2rem)] h-3/4 rounded-2xl px-4 backdrop-blur-xl shadow-lg overflow-hidden"
            : "max-w-360 border-transparent top-0 w-full h-full px-10 backdrop-blur-md",
        )}
      >
        <PageBackground
          wrapperClassName={cn(
            "transition-opacity scale-[1.01]",
            !scrolled && "opacity-100",
          )}
        />

        {scrolled ? (
          <>
            <CornerLight place="top-right" />
            <CornerLight place="bottom-left" />
          </>
        ) : (
          <BorderLight place="bottom" />
        )}

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-(--glass-bg) border border-(--glass-border) transition-all">
            <div className="w-5 h-5 rounded-full border-2 border-dashed border-(--accent) animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-black text-sm lg:text-[18px] tracking-tight text-(--accent)">
              طریق
            </h3>
            <p className="text-[10px] font-bold mt-0.5 text-(--text-secondary)">
              حسینیه عاشقان ائمه اطهار(ع)
            </p>
          </div>
        </div>

        <nav
          className="hidden lg:flex items-center gap-6 text-[13px] font-bold relative z-10"
          style={{ color: "var(--text-secondary)" }}
        >
          {[
            "صفحه اصلی",
            "مراسمات",
            "کلاس‌ها",
            "طرح‌ها",
            "رسانه",
            "گالری",
            "درباره ما",
            "ارتباط با ما",
          ].map((item, i) => (
            <a
              key={i}
              href="#"
              className="relative py-8 transition-colors hover:opacity-80"
              style={{ color: i === 0 ? "var(--accent)" : undefined }}
            >
              {item}
              {i === 0 && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.75 rounded-t-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              )}
            </a>
          ))}
        </nav>

        <div
          className="flex items-center gap-2 relative z-10"
          style={{ color: "var(--text-secondary)" }}
        >
          <Glass className="p-0! rounded-2xl">
            <span
              className="flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-2xl text-xs font-black transition-all hover:opacity-85"
              style={{
                background:
                  "linear-gradient(135deg, rgba(45,212,191,0.85), rgba(20,184,166,0.85))",
                color: "white",
              }}
            >
              <User className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">ورود / ثبت‌نام</span>
            </span>
          </Glass>
          <ThemeToggle />
          <Glass className="p-0! rounded-2xl">
            <span className="flex items-center justify-center p-2.5 rounded-2xl">
              <Search className="w-4 h-4" />
            </span>
          </Glass>
        </div>
      </div>
    </header>
  );
};

export default Header;
