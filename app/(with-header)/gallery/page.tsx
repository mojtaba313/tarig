import { Glass } from "@/components/glass";
import { Images } from "lucide-react";

const albums = [
  { title: "مراسم محرم ۱۴۰۳", count: "۲۴", year: "۱۴۰۳" },
  { title: "اعتکاف ۱۴۰۳", count: "۱۸", year: "۱۴۰۳" },
  { title: "کارگاه‌های آموزشی", count: "۳۲", year: "۱۴۰۳" },
  { title: "مراسم دهه فجر", count: "۱۵", year: "۱۴۰۳" },
  { title: "سفر مشهد مقدس", count: "۴۲", year: "۱۴۰۳" },
  { title: "مراسم شب‌های قدر", count: "۲۸", year: "۱۴۰۳" },
];

export default function GalleryPage() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          <span className="text-(--accent)">گالری تصاویر</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">آلبوم تصاویر حسینیه</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {albums.map((album, i) => (
          <Glass key={i} className="rounded-2xl p-5 space-y-4 group cursor-pointer">
            <div className="w-full aspect-video rounded-xl bg-(--glass-bg) flex items-center justify-center overflow-hidden">
              <Images className="w-10 h-10 text-(--text-secondary)/30 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div>
              <h3 className="font-black text-sm text-(--text-primary)">{album.title}</h3>
              <p className="text-xs text-(--text-secondary) mt-1">
                {album.count} عکس • {album.year}
              </p>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}
