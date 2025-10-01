import { Skeleton } from "@/components/ui/skeleton";

export function MovieGridSkeleton({
  count = 6,
  withGrid = true
}: {
  count?: number;
  withGrid?: boolean;
}) {
  const skeletons = Array.from({ length: count }).map((_, i) => (
    <Skeleton key={i} className="aspect-[9/16]" />
  ));

  if (!withGrid) {
    return <>{skeletons}</>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {skeletons}
    </div>
  );
}

export function MovieCarouselSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="flex gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="aspect-[9/16] w-40" />
      ))}
    </div>
  );
}

export function MovieDetailsSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <Skeleton className="w-64 h-96" />
      <div className="flex-1 space-y-4">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  );
}

