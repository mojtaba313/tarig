import { ChevronRight, ChevronLeft, Heart, Clock } from "lucide-react";

const events = [
  {
    tag: "تعزیه",
    bg: "rgba(5,150,105,0.7)",
    title: "شهادت حضرت علی (ع)",
    sub: "گروه تعزیه حسینیه",
    time: "جمعه ۵ تیر، ۱۴:۳۰",
  },
  {
    tag: "کارگاه",
    bg: "rgba(217,119,6,0.7)",
    title: "کارگاه سبک زندگی اسلامی",
    sub: "استاد رفیعی",
    time: "شنبه ۱۲ تیر، ۱۷:۰۰",
  },
  {
    tag: "مراسم",
    bg: "rgba(37,99,235,0.7)",
    title: "قرائت دعای کمیل",
    sub: "کربلایی جواد مقدم",
    time: "پنجشنبه‌ها، ۲۱:۰۰",
  },
  {
    tag: "کلاس",
    bg: "rgba(147,51,234,0.7)",
    title: "دوره تفسیر قرآن",
    sub: "استاد محمدی",
    time: "دوشنبه‌ها ۱۸:۳۰",
  },
];

const UpcomingEvents = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3
          className="font-black text-sm lg:text-base flex items-center gap-2"
          style={{ color: "var(--text-primary)" }}
        >
          <span
            className="w-1 h-4 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          برنامه‌های پیش رو
        </h3>
        <div className="flex gap-2" dir="ltr">
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center glass transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center glass transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 lg:gap-4">
        {events.map((item, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden min-h-35 p-4 flex flex-col justify-between group"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(8px) saturate(160%)",
              border: "1px solid var(--glass-border)",
            }}
          >
            <div className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
            <div
              className="absolute inset-0 rounded-2xl bg-cover bg-center opacity-25 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=300)",
              }}
            />
            <div className="flex justify-between items-start relative">
              <span
                className="text-[9px] px-2.5 py-0.5 rounded-md font-black text-white"
                style={{ backgroundColor: item.bg }}
              >
                {item.tag}
              </span>
              <Heart className="w-4 h-4 text-white/30 hover:text-red-500 transition-colors cursor-pointer" />
            </div>
            <div className="relative space-y-1">
              <h5
                className="font-black text-xs"
                style={{ color: "var(--text-primary)" }}
              >
                {item.title}
              </h5>
              <p
                className="text-[10px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.sub}
              </p>
              <p
                className="text-[9px] flex items-center gap-1"
                style={{ color: "var(--text-secondary)" }}
              >
                <Clock
                  className="w-3 h-3"
                  style={{ color: "var(--accent)" }}
                />
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingEvents;
