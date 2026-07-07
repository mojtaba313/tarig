import { Users, Calendar, BookOpen, HandHelping } from "lucide-react";
import { Glass } from "@/components/glass";
import prisma from "@/lib/prisma";

async function getStats() {
  const [userCount, eventCount, classCount, projectCount] = await Promise.all([
    prisma.user.count(),
    Promise.resolve(0),
    Promise.resolve(0),
    Promise.resolve(0),
  ]);
  return { userCount, eventCount, classCount, projectCount };
}

const cards = [
  { label: "کاربران", icon: Users, color: "text-(--accent)", get: (s: Awaited<ReturnType<typeof getStats>>) => s.userCount },
  { label: "مراسمات", icon: Calendar, color: "text-blue-400", get: (s: Awaited<ReturnType<typeof getStats>>) => s.eventCount },
  { label: "کلاس‌ها", icon: BookOpen, color: "text-amber-400", get: (s: Awaited<ReturnType<typeof getStats>>) => s.classCount },
  { label: "طرح‌ها", icon: HandHelping, color: "text-emerald-400", get: (s: Awaited<ReturnType<typeof getStats>>) => s.projectCount },
];

export async function DashboardStats() {
  const stats = await getStats();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Glass key={card.label} className="rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <card.icon className={`w-5 h-5 ${card.color}`} />
          </div>
          <p className="text-3xl font-black text-(--text-primary)">{card.get(stats)}</p>
          <p className="text-xs font-bold text-(--text-secondary)">{card.label}</p>
        </Glass>
      ))}
    </div>
  );
}
