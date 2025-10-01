"use client";

import { MovieCard } from "@/components/movie/card";
import { Context } from "@/components/sections/top-3-by-provider/context";
import type { DiscoverMovieResult } from "@/lib/tmdb";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { use } from "react";
import SelectProvider from "./Selector";
import { apiClient } from "@/lib/api/client";
import type { DiscoverMovieResponse } from "@/lib/tmdb";
import { MovieGridSkeleton } from "@/components/shared/loading-states";
import { QueryErrorFallback } from "@/components/ui/query-error-fallback";

export default function Movies() {
  const context = use(Context);
  const query = useQuery({
    queryKey: [`providers:top-movies:${context.provider}`],
    queryFn: async () => {
      const response = await apiClient<{ success: boolean; data: DiscoverMovieResponse }>(
        `/api/providers/top-movies/${context.provider}`
      );
      return response.data.results?.slice(0, 3) || [];
    },
    placeholderData:
      context.initialProvider === context.provider
        ? keepPreviousData
        : undefined,
    initialData:
      context.initialProvider === context.provider
        ? context.initialMovies?.results?.slice(0, 3)
        : undefined,
  });

  return (
    <div className="grid grid-1 lg:grid-cols-[1fr_3fr] gap-6">
      <div>
        <SelectProvider />{" "}
      </div>
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {query.isError ? (
          <div className="col-span-3">
            <QueryErrorFallback
              message={query.error?.message || "Failed to load movies. Please try again."}
              onRetry={() => query.refetch()}
            />
          </div>
        ) : query.isLoading && !query.data ? (
          <MovieGridSkeleton count={3} withGrid={false} />
        ) : (
          query.data?.map((movie: DiscoverMovieResult) => (
            <div key={movie.id}>
              <MovieCard movie={movie} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

