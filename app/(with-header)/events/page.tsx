import { Suspense } from "react";
import { Glass } from "@/components/glass";
import { Calendar, MapPin, Clock } from "lucide-react";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { Skeleton } from "@/components/ui";

export const dynamic = "force-dynamic";

async function EventsList() {
  let events: Awaited<ReturnType<typeof prisma.event.findMany>> = [];
  try {
    events = await prisma.event.findMany({
      where: { published: true },
      orderBy: { date: "asc" },
      take: 20,
    });
  } catch {
    return null;
  }

  if (!events || events.length === 0) {
    return (
      <Glass className="rounded-2xl p-12 text-center">
        <Calendar className="w-12 h-12 text-(--accent)/40 mx-auto mb-4" />
        <p className="font-black text-(--text-primary)">مراسمی یافت نشد</p>
        <p className="text-sm text-(--text-secondary) mt-1">به زودی مراسمات جدید اضافه خواهد شد</p>
      </Glass>
    );
  }

  return (
    <div className="grid gap-4">
      {events.map((event) => (
        <Glass key={event.id} className="rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 space-y-2">
            <h3 className="font-black text-(--text-primary)">{event.title}</h3>
            <div className="flex flex-wrap gap-3 text-xs text-(--text-secondary)">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-(--accent)" />
                {new Date(event.date).toLocaleDateString("fa-IR")}
              </span>
              {event.time && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-(--accent)" />
                  {event.time}
                </span>
              )}
              {event.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-(--accent)" />
                  {event.location}
                </span>
              )}
            </div>
          </div>
          <Link
            href={`/events/${event.slug}`}
            className="text-xs font-bold text-(--accent) hover:underline shrink-0"
          >
            جزئیات بیشتر
          </Link>
        </Glass>
      ))}
    </div>
  );
}

export default function EventsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl lg:text-4xl font-black text-(--text-primary)">
          <span className="text-(--accent)">مراسمات</span>
        </h1>
        <p className="text-(--text-secondary) text-sm">مراسمات و برنامه‌های حسینیه</p>
      </div>
      <Suspense
        fallback={
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl p-5 glass space-y-3">
                <Skeleton className="h-5 w-48 rounded-md" />
                <Skeleton className="h-4 w-64 rounded-md" />
              </div>
            ))}
          </div>
        }
      >
        <EventsList />
      </Suspense>
    </div>
  );
}
