import { Skeleton, SkeletonGroup } from "@/components/ui";

export default function UILoading() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-8 lg:py-12 space-y-12">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-96 mx-auto rounded-xl" />
        <Skeleton className="h-5 w-64 mx-auto rounded-md" />
      </div>

      <div className="rounded-3xl p-6 lg:p-8 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="w-1 h-5 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-md" />
          </div>
          <div className="flex flex-wrap gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-11 w-28 rounded-2xl" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl p-5 space-y-4">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-2xl" />
            </div>
          ))}
        </div>

        <SkeletonGroup count={3} />
      </div>
    </div>
  );
}
