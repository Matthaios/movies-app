"use client";

import { MovieCard } from "@/components/movie/card";
import { DiscoverMovieResult } from "@/lib/tmdb";
import { Loader2 } from "lucide-react";
import { Text } from "@/components/elements/text";
import { InfiniteMovieSkeleton } from "./infinite-movie-skeleton";

interface InfiniteMovieGridProps {
  movies: DiscoverMovieResult[];
  isLoading?: boolean;
  hasNextPage?: boolean;
  onLoadMore?: () => void;
  isFetchingNextPage?: boolean;
}

export function InfiniteMovieGrid({
  movies,
  isLoading = false,
  hasNextPage = false,
  onLoadMore,
  isFetchingNextPage = false,
}: InfiniteMovieGridProps) {
  if (isLoading) {
    return <InfiniteMovieSkeleton />;
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-8">
        <Text className="text-muted-foreground">No movies found</Text>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 mb-8">
        {movies.map((movie) => (
          movie && <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {isFetchingNextPage && (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="h-6 w-6 animate-spin" />
          <Text className="ml-2">Loading more movies...</Text>
        </div>
      )}
    </>
  );
}
