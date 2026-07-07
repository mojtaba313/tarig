import { Skeleton } from "@/components/ui";

export default function ContactLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <Skeleton className="h-10 w-56 mx-auto rounded-xl" />
        <Skeleton className="h-4 w-72 mx-auto rounded-md" />
      </div>
      <div className="rounded-2xl p-8 glass space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <Skeleton className="h-11 w-full rounded-2xl" />
          <Skeleton className="h-11 w-full rounded-2xl" />
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <Skeleton className="h-11 w-full rounded-2xl" />
          <Skeleton className="h-11 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-11 w-full rounded-2xl" />
      </div>
    </div>
  );
}
