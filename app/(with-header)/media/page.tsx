import { Glass } from "@/components/glass";
import { Image, Play, FileText } from "lucide-react";

const mediaItems = [
  { type: "image", title: "سخنرانی استاد رفیعی", icon: Image, bg: "from-blue-500/20 to-blue-600/10" },
  { type: "video", title: "مراسم دعای کمیل", icon: Play, bg: "from-emerald-500/20 to-emerald-600/10" },
  { type: "audio", title: "تلاوت سوره یاسین", icon: FileText, bg: "from-amber-500/20 to-amber-600/10" },
  { type: "image", title: "کارگاه آموزشی", icon: Image, bg: "from-purple-500/20 to-purple-600/10" },
  { type: "video", title: "سخنرانی محرم", icon: Play, bg: "from-red-500/20 to-red-600/10" },
  { type: "image", title: "گل‌کاری حرم", icon: Image, bg: "from-teal-500/20 to-teal-600/10" },
];

export default function MediaPage() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          <span className="text-(--accent">رسانه</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">مجموعه چندرسانه‌ای حسینیه</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mediaItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <Glass key={i} className={`rounded-2xl p-5 space-y-4 bg-linear-to-br ${item.bg}`}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 text-(--accent)">
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-(--text-secondary) uppercase tracking-wider">{item.type}</p>
              <h3 className="font-black text-sm text-(--text-primary)">{item.title}</h3>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
