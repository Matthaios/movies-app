"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { SearchMovieResponse } from "@/features/search/types";

export async function searchMovies(
  query: string,
  page: number = 1
): Promise<SearchMovieResponse | null> {
  if (!query.trim()) return null;

  return tmdb(
    `search/movie`,
    {
      query: query.trim(),
      include_adult: "false",
      page: page.toString(),
    },
    {
      next: {
        revalidate: CACHE_DURATION.HOURLY,
        tags: [`search-${query}`],
      },
    }
  );
}

