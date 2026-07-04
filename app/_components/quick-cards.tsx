import { Calendar, GraduationCap, Video, Heart, BookOpen, Radio } from "lucide-react";
import { Glass } from "../../components/glass";

const cards = [
  { icon: Calendar, title: "تقویم مراسمات", desc: "برنامه‌های هفتگی" },
  { icon: GraduationCap, title: "ثبت‌نام کلاس‌ها", desc: "ثبت‌نام آسان و سریع" },
  { icon: Video, title: "هنر و رسانه", desc: "تئاتر، سرود، فیلم" },
  { icon: Heart, title: "طرح‌های خیرخواهانه", desc: "ساختن آینده بهتر" },
  { icon: BookOpen, title: "کلاس‌های من", desc: "دسترسی به دوره‌ها" },
  { icon: Radio, title: "پخش زنده", desc: "مراسم در لحظه" },
];

const QuickCards = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 lg:gap-4">
      {cards.map((card, idx) => (
        <Glass
          key={idx}
          className="rounded-xl lg:rounded-2xl h-32 lg:h-36 text-center flex flex-col items-center justify-center px-3 py-4 group cursor-pointer transition-all duration-200 hover:scale-[1.02] relative overflow-hidden"
        >
          <div
            className="p-2.5 lg:p-3 rounded-xl mb-2 group-hover:scale-110 transition-transform"
            style={{
              background: "rgba(45,212,191,0.08)",
              color: "var(--accent)",
            }}
          >
            <card.icon className="w-4 h-4 lg:w-5 lg:h-5 stroke-[2.2]" />
          </div>
          <h4
            className="font-black text-[10px] lg:text-xs mb-0.5"
            style={{ color: "var(--text-primary)" }}
          >
            {card.title}
          </h4>
          <p
            className="text-[8px] lg:text-[9px] font-medium leading-normal px-1"
            style={{ color: "var(--text-secondary)" }}
          >
            {card.desc}
          </p>
        </Glass>
      ))}
    </div>
  );
};

export default QuickCards;
