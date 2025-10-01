"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { DiscoverMovieResponse, DiscoverMovieOptions } from "../types";

export async function getLatestMovies(): Promise<DiscoverMovieResponse | null> {
  return tmdb<DiscoverMovieOptions>(
    `discover/movie`,
    {
      sort_by: "primary_release_date.desc",
      "primary_release_date.lte": "2024-12-31",
      include_adult: false,
      region: "US",
      page: 1,
    },
    {
      next: {
        revalidate: CACHE_DURATION.DAILY,
        tags: [`latest-movies`],
      },
    }
  );
}

