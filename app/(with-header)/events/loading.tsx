import { Skeleton } from "@/components/ui";

export default function EventsLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-40 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-56 mx-auto rounded-md" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl p-5 glass space-y-3">
            <Skeleton className="h-5 w-48 rounded-md" />
            <Skeleton className="h-4 w-64 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
