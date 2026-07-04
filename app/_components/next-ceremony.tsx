"use client";

import { MapPin, ChevronLeft } from "lucide-react";
import { Glass, CornerLight, BorderLight } from "../../components/glass";

const NextCeremony = () => {
  return (
    <Glass className="rounded-4xl p-6 lg:p-7 text-center space-y-5 relative">
      <CornerLight place="top-right" />
      <BorderLight place="top" />
      <BorderLight place="bottom" />

      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-[9px] font-black px-4 py-1 rounded-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(45,212,191,0.85), rgba(20,184,166,0.85))",
        }}
      >
        مراسم بعدی
      </div>

      <h3
        className="text-xl lg:text-2xl font-black pt-3"
        style={{ color: "var(--accent)" }}
      >
        دعای ندبه
      </h3>

      <div
        className="text-xs font-black space-y-1"
        style={{ color: "var(--text-primary)" }}
      >
        <p>جمعه، ۲۴ خرداد ۱۴۰۳</p>
        <p
          className="font-bold text-[11px]"
          style={{ color: "var(--text-secondary)" }}
        >
          ساعت ۷:۰۰ صبح
        </p>
      </div>

      <div
        className="flex items-center justify-center gap-1 text-[10px] font-medium pb-4 max-w-45 mx-auto"
        style={{
          color: "var(--text-secondary)",
          borderBottom: "1px solid var(--glass-border)",
        }}
      >
        <MapPin
          className="w-3.5 h-3.5 shrink-0"
          style={{ color: "var(--accent)" }}
        />
        <span className="truncate">
          حسینیه عاشقان ائمه اطهار (ع)
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2" dir="ltr">
        {[
          { num: "02", label: "روز", primary: true },
          { num: "12", label: "ساعت", primary: false },
          { num: "43", label: "دقیقه", primary: false },
          { num: "28", label: "ثانیه", primary: false },
        ].map((t, i) => (
          <div
            key={i}
            className="p-2.5 rounded-2xl"
            style={{
              background: t.primary
                ? "rgba(45,212,191,0.08)"
                : "rgba(3,9,16,0.4)",
              border: "1px solid var(--glass-border)",
            }}
          >
            <span
              className="text-lg lg:text-xl font-black block tracking-tight"
              style={{
                color: t.primary
                  ? "var(--accent)"
                  : t.num === "28"
                    ? "rgba(107,114,128,0.6)"
                    : "var(--text-primary)",
              }}
            >
              {t.num}
            </span>
            <span
              className="text-[9px] font-bold block mt-0.5"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.label}
            </span>
          </div>
        ))}
      </div>

      <button
        className="w-full text-xs font-black py-3 rounded-2xl transition-all hover:opacity-80 flex items-center justify-center gap-1 group glass"
        style={{ color: "var(--accent)" }}
      >
        <span>مشاهده جزئیات مراسم</span>
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      </button>
    </Glass>
  );
};

export default NextCeremony;
