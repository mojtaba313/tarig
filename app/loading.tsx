import { Skeleton } from "@/components/ui";
import { Footer } from "@/components/layout";

export default function HomeLoading() {
  return (
    <>
      <main className="space-y-8 lg:space-y-12 pb-6 lg:pb-10">
        <section className="relative overflow-hidden">
          <div className="p-10 lg:p-32">
            <div className="max-w-xl space-y-6">
              <Skeleton className="h-14 w-3/4 rounded-xl" />
              <Skeleton className="h-10 w-1/2 rounded-xl" />
              <Skeleton className="h-14 w-56 rounded-xl mt-8" />
              <div className="flex gap-3 pt-3">
                <Skeleton className="h-12 w-36 rounded-2xl" />
                <Skeleton className="h-12 w-36 rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        <div className="p-6 lg:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 lg:gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl h-32 lg:h-36 p-4">
                <Skeleton variant="circular" width={36} height={36} className="mx-auto" />
                <Skeleton className="h-3 w-3/4 mx-auto mt-4" />
                <Skeleton className="h-2 w-1/2 mx-auto mt-2" />
              </div>
            ))}
          </div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-8 mt-8">
            <div className="lg:col-span-4 space-y-6">
              <Skeleton className="h-80 rounded-3xl" />
              <Skeleton className="h-64 rounded-3xl hidden lg:block" />
            </div>
            <div className="lg:col-span-8 space-y-8 mt-8 lg:mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-35 rounded-2xl" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
