import { Glass } from "@/components/glass";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui";

const projects = [
  {
    title: "کمک به دانش‌آموزان بی‌بضاعت",
    desc: "تامین لوازم التحریر و پوشاک برای دانش‌آموزان نیازمند منطقه",
    progress: 75,
    raised: "۷۵",
    goal: "۱۰۰",
  },
  {
    title: "تهیه جهیزیه",
    desc: "کمک به تامین جهیزیه نوعروسان نیازمند",
    progress: 60,
    raised: "۶۰",
    goal: "۱۰۰",
  },
  {
    title: "ساخت مرکز فرهنگی",
    desc: "کمک به ساخت و تجهیز مرکز فرهنگی حسینیه",
    progress: 40,
    raised: "۴۰",
    goal: "۱۰۰",
  },
];

export default function ProjectsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          <span className="text-(--accent)">طرح‌های مشارکتی</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">در طرح‌های خیریه و فرهنگی ما مشارکت کنید</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <Glass key={i} className="rounded-2xl p-5 space-y-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-(--accent)/8 text-(--accent)">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-black text-sm text-(--text-primary)">{project.title}</h3>
            <p className="text-xs text-(--text-secondary)">{project.desc}</p>
            <div className="space-y-2">
              <div className="h-2 rounded-full bg-(--glass-bg) overflow-hidden">
                <div
                  className="h-full rounded-full bg-(--accent) transition-all"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-(--text-secondary)">
                <span>{project.raised} میلیون تومان</span>
                <span>هدف: {project.goal} میلیون تومان</span>
              </div>
            </div>
            <Button variant="primary" size="sm" fullWidth>
              مشارکت
            </Button>
          </Glass>
        ))}
      </div>
    </div>
  );
}
