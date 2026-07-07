import { Skeleton } from "@/components/ui";

export default function MediaLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-32 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-56 mx-auto rounded-md" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl p-5 glass space-y-4">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <Skeleton className="h-3 w-12 rounded-md" />
            <Skeleton className="h-5 w-36 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
