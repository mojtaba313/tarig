import { Skeleton } from "@/components/ui";

export default function ProjectsLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-48 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-64 mx-auto rounded-md" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-2xl p-5 glass space-y-4">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <Skeleton className="h-5 w-36 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-3/4 rounded-md" />
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-9 w-full rounded-2xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
