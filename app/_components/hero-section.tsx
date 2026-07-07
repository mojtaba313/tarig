"use client";

import { Calendar, Info } from "lucide-react";
import { DirectLight } from "@/components/glass";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";

const HeroSection = () => {
  return (
    <div className="relative p-10 lg:p-32">
      <DirectLight place="right" className="translate-y-24" />

      <div className="relative">
        <div className="max-w-xl space-y-8 flex flex-col items-center lg:block">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.4] text-(--text-primary)">
            طریـق
            <span className="text-(--accent)"> عشـق </span>
            را از
            <span className="text-(--accent)"> عاشـقان </span>
            آموز
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-(--accent)">
            حسینیه عاشقان ائمه اطهار (ع)
          </p>
          <div className="py-4">
            <ContainerTextFlip
              words={[
                "کانون فرهنگی هنری محبّان ام ابیها (س)",
                "موسسه قرآنی مکتب نورالهدی",
              ]}
              interval={4000}
              className="font-black min-w-max"
              textClassName=" min-w-max"
              animationDuration={600}
            />
          </div>
          <div className="pt-3 flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black transition-all hover:opacity-85"
              style={{
                background:
                  "linear-gradient(135deg, rgba(45,212,191,0.85), rgba(20,184,166,0.85))",
                color: "white",
                boxShadow: "0 4px 16px rgba(45,212,191,0.2)",
              }}
            >
              <Calendar className="w-4 h-4" />
              مشاهده برنامه‌ها
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold glass transition-all text-(--text-secondary)">
              <Info className="w-4 h-4 text-(--accent)" />
              درباره حسینیه
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
