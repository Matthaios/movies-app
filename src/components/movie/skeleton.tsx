"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MovieCardSkeleton() {
  return (
    <Card className="overflow-hidden py-0">
      <div className="aspect-[9/16] relative bg-muted group">
        {/* Poster skeleton */}
        <Skeleton className="w-full h-full" />
      </div>
    </Card>
  );
}

