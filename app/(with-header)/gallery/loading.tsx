import { Skeleton } from "@/components/ui";

export default function GalleryLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-48 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-48 mx-auto rounded-md" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl p-5 glass space-y-4">
            <div className="w-full aspect-video rounded-xl bg-(--glass-bg)" />
            <Skeleton className="h-5 w-36 rounded-md" />
            <Skeleton className="h-3 w-24 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
