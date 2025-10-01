"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { DiscoverMovieResponse, DiscoverMovieOptions } from "@/features/movies/types";
import type { MostWatchedMoviesFilters } from "../types";

export async function getMostWatchedMovies(
  filters?: MostWatchedMoviesFilters
): Promise<DiscoverMovieResponse | null> {
  const params: Record<string, string | boolean> = {
    sort_by: "popularity.desc",
    include_adult: false,
    include_video: false,
  };

  // Add release year filter
  if (filters?.releaseYear) {
    params["primary_release_date.gte"] = `${filters.releaseYear}-01-01`;
    params["primary_release_date.lte"] = `${filters.releaseYear}-12-31`;
  }

  // Add genre filter
  if (filters?.genreId) {
    params["with_genres"] = filters.genreId.toString();
  }

  // Add score filters
  if (filters?.minScore !== undefined) {
    params["vote_average.gte"] = filters.minScore.toString();
  }
  if (filters?.maxScore !== undefined) {
    params["vote_average.lte"] = filters.maxScore.toString();
  }

  // Add page filter
  if (filters?.page) {
    params["page"] = filters.page.toString();
  }

  return tmdb<DiscoverMovieOptions>(`discover/movie`, params, {
    next: {
      revalidate: CACHE_DURATION.DAILY,
      tags: [
        "most-watched-movies",
        ...(filters?.genreId ? [`genre-${filters.genreId}`] : []),
        ...(filters?.releaseYear ? [`year-${filters.releaseYear}`] : []),
      ],
    },
  });
}

