import { Glass, CornerLight } from "../../components/glass";

const newsItems = [
  {
    title: "ثبت‌نام دوره جدید کلاس‌های تابستانی کانون",
    date: "۱۴۰۳/۰۳/۲۰",
  },
  {
    title: "گزارش طرح کمک مومنانه به خانواده‌های نیازمند",
    date: "۱۴۰۳/۰۳/۱۸",
  },
];

const NewsSidebar = () => {
  return (
    <Glass className="rounded-3xl p-5 lg:p-6 space-y-4 relative overflow-hidden">
      <CornerLight place="bottom-left" lightClassName="bg-teal-400" />
      <div
        className="flex items-center justify-between pb-3"
        style={{ borderBottom: "1px solid var(--glass-border)" }}
      >
        <h4
          className="font-black text-xs flex items-center gap-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          <span
            className="w-1 h-3.5 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          آخرین اخبار و اطلاعیه‌ها
        </h4>
        <a
          href="#"
          className="text-[10px] font-black hover:underline"
          style={{ color: "var(--accent)" }}
        >
          مشاهده همه
        </a>
      </div>

      <div className="space-y-3">
        {newsItems.map((news, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 group cursor-pointer pb-2 last:pb-0"
            style={{
              borderBottom:
                idx === 0 ? "1px solid var(--glass-border)" : "none",
            }}
          >
            <div
              className="w-11 h-11 rounded-xl shrink-0 overflow-hidden"
              style={{
                background: "rgba(3,9,16,0.4)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <div
                className="w-full h-full bg-cover bg-center opacity-70"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=80)",
                }}
              />
            </div>
            <div className="space-y-0.5">
              <h5
                className="font-bold text-[11px] leading-snug transition-colors group-hover:opacity-80"
                style={{ color: "var(--text-primary)" }}
              >
                {news.title}
              </h5>
              <span
                className="text-[9px] block font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {news.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Glass>
  );
};

export default NewsSidebar;
