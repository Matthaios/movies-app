"use client";

import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Section } from "@/components/elements/section";
import { Text } from "@/components/elements/text";
import { InfiniteMovieGrid, useInfiniteScroll } from "@/features/movies";
import type { DiscoverMovieResult, DiscoverMovieResponse } from "@/features/movies/types";
import type { Genre } from "@/features/discovery/types";
import type { MostWatchedMoviesFilters } from "../types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState, Suspense } from "react";
import { Filters } from "./filters";
import { apiClient } from "@/lib/api/client";
import { BackToTopButton } from "@/components/ui/back-to-top-button";
import { QueryErrorFallback } from "@/components/ui/query-error-fallback";

async function fetchMostWatchedMovies({
  pageParam = 1,
  filters = {},
}: {
  pageParam?: number;
  filters?: MostWatchedMoviesFilters;
}): Promise<DiscoverMovieResponse> {
  const apiFilters: MostWatchedMoviesFilters = {
    page: pageParam,
    releaseYear: filters.releaseYear,
    genreId: filters.genreId,
    minScore: filters.minScore,
    maxScore: filters.maxScore,
  };

  const searchParams = new URLSearchParams();

  // Add page parameter
  if (apiFilters.page) {
    searchParams.set("page", apiFilters.page.toString());
  }

  // Add filter parameters only if they have valid values
  if (apiFilters.releaseYear !== undefined) {
    searchParams.set("releaseYear", apiFilters.releaseYear.toString());
  }
  if (apiFilters.genreId !== undefined) {
    searchParams.set("genreId", apiFilters.genreId.toString());
  }
  if (apiFilters.minScore !== undefined) {
    searchParams.set("minScore", apiFilters.minScore.toString());
  }
  if (apiFilters.maxScore !== undefined) {
    searchParams.set("maxScore", apiFilters.maxScore.toString());
  }

  const response = await apiClient<{ success: boolean; data: DiscoverMovieResponse }>(
    `/api/most-watched?${searchParams}`
  );
  return response.data;
}

interface MostWatchedClientProps {
  genres: Genre[];
  placeholderMovies: DiscoverMovieResult[];
  initialFilters: MostWatchedMoviesFilters;
}

export default function MostWatchedClient({
  genres,
  placeholderMovies,
  initialFilters,
}: MostWatchedClientProps) {
  const [filters, setFilters] = useState<MostWatchedMoviesFilters>(() => {
    // Convert initialFilters to MostWatchedMoviesFilters format
    return {
      releaseYear: initialFilters.releaseYear,
      genreId: initialFilters.genreId,
      minScore: initialFilters.minScore,
      maxScore: initialFilters.maxScore,
    };
  });

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["most-watched-movies", filters],
    queryFn: ({ pageParam }) => fetchMostWatchedMovies({ pageParam, filters }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });

  const loadMoreRef = useInfiniteScroll({
    hasNextPage,
    isFetching,
    fetchNextPage,
    threshold: 500,
  });

  const allMovies = data?.pages.flatMap((page) => page.results) || [];

  return (
    <>
      <Section top="sm" bottom="sm">
        <Container>
          <Heading headingSize="h2" as="h1">
            Most Watched Movies
          </Heading>
          <Text className="mb-6">
            Discover the most popular movies based on viewership and ratings
          </Text>

          <Suspense fallback={<div className="h-16" />}>
            <Filters
              genres={genres}
              initialFilters={initialFilters}
              onFiltersChange={setFilters}
            />
          </Suspense>

          {status === "pending" ? (
            <InfiniteMovieGrid movies={placeholderMovies} isLoading={true} />
          ) : status === "error" ? (
            <QueryErrorFallback
              message={error?.message || "Failed to load movies. Please try again."}
              onRetry={() => refetch()}
            />
          ) : (
            <>
              <InfiniteMovieGrid
                movies={allMovies as DiscoverMovieResult[]}
                hasNextPage={hasNextPage}
                onLoadMore={fetchNextPage}
                isFetchingNextPage={isFetchingNextPage}
              />

              {/* Infinite scroll trigger element */}
              <div ref={loadMoreRef} className="h-4" />

              {/* <div className="text-center">
                <Button
                  onClick={() => fetchNextPage()}
                  disabled={!hasNextPage || isFetching}
                  className="min-w-[200px]"
                >
                  {isFetchingNextPage ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading more...
                    </>
                  ) : hasNextPage ? (
                    'Load More'
                  ) : (
                    'Nothing more to load'
                  )}
                </Button>
              </div> */}

              {isFetching && !isFetchingNextPage && (
                <div className="text-center mt-4">
                  <Text className="text-muted-foreground">Fetching...</Text>
                </div>
              )}
            </>
          )}
        </Container>
      </Section>

      {/* Back to top button */}
      <BackToTopButton />
    </>
  );
}

