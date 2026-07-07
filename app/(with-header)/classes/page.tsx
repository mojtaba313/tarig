import { Suspense } from "react";
import { Glass } from "@/components/glass";
import { BookOpen, User, Clock } from "lucide-react";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { Skeleton } from "@/components/ui";

export const dynamic = "force-dynamic";

async function ClassesList() {
  let classes: Awaited<ReturnType<typeof prisma.class.findMany>> = [];
  try {
    classes = await prisma.class.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  } catch {
    return null;
  }

  if (!classes || classes.length === 0) {
    return (
      <Glass className="rounded-2xl p-12 text-center">
        <BookOpen className="w-12 h-12 text-(--accent)/40 mx-auto mb-4" />
        <p className="font-black text-(--text-primary)">کلاسی یافت نشد</p>
        <p className="text-sm text-(--text-secondary) mt-1">به زودی کلاس‌های جدید اضافه خواهد شد</p>
      </Glass>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {classes.map((cls) => (
        <Glass key={cls.id} className="rounded-2xl p-5 space-y-3">
          <h3 className="font-black text-sm text-(--text-primary)">{cls.title}</h3>
          <div className="space-y-1.5 text-xs text-(--text-secondary)">
            {cls.instructor && (
              <p className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-(--accent)" />
                {cls.instructor}
              </p>
            )}
            {cls.schedule && (
              <p className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-(--accent)" />
                {cls.schedule}
              </p>
            )}
          </div>
          {cls.description && (
            <p className="text-xs text-(--text-secondary) line-clamp-2">{cls.description}</p>
          )}
          <Link
            href={`/classes/${cls.slug}`}
            className="block text-center text-xs font-bold text-(--accent) mt-2 pt-3 border-t border-(--glass-border) hover:underline"
          >
            جزئیات بیشتر
          </Link>
        </Glass>
      ))}
    </div>
  );
}

export default function ClassesPage() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          <span className="text-(--accent)">کلاس‌ها</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">دوره‌های آموزشی و کلاس‌های حسینیه</p>
      </div>
      <Suspense
        fallback={
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl p-5 glass space-y-3">
                <Skeleton className="h-5 w-36 rounded-md" />
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-4 w-full rounded-md" />
              </div>
            ))}
          </div>
        }
      >
        <ClassesList />
      </Suspense>
    </div>
  );
}
