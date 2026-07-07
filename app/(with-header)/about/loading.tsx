import { Skeleton } from "@/components/ui";

export default function AboutLoading() {
  return (
    <div className="p-6 lg:p-10 space-y-10 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <Skeleton className="h-12 w-64 mx-auto rounded-xl" />
        <Skeleton className="h-5 w-full max-w-2xl mx-auto rounded-md" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl p-6 space-y-3 glass">
            <Skeleton className="w-5 h-5 rounded-md" />
            <Skeleton className="h-4 w-20 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
          </div>
        ))}
      </div>
      <div className="rounded-2xl p-8 space-y-4 glass">
        <Skeleton className="h-6 w-32 mx-auto rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-3/4 mx-auto rounded-md" />
      </div>
    </div>
  );
}
