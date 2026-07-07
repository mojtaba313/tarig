import { Skeleton } from "@/components/ui";

export default function AuthLoading() {
  return (
    <div className="flex items-center justify-center p-4 w-full min-h-dvh">
      <div className="w-full max-w-md rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-3">
          <Skeleton className="h-8 w-32 mx-auto rounded-lg" />
          <Skeleton className="h-4 w-56 mx-auto rounded-md" />
        </div>
        <div className="space-y-4 pt-4">
          <Skeleton className="h-11 w-full rounded-2xl" />
          <Skeleton className="h-11 w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-11 w-full rounded-2xl" />
            <Skeleton className="h-11 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-11 w-full rounded-2xl" />
          <Skeleton className="h-11 w-full rounded-2xl mt-6" />
        </div>
      </div>
    </div>
  );
}
