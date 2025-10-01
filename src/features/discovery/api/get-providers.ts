"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { DiscoverMovieResponse, DiscoverMovieOptions, WatchProvidersMovieResponse } from "../types";

export async function listWatchProvidersMovie(): Promise<WatchProvidersMovieResponse | null> {
  return tmdb(
    `watch/providers/movie`,
    {
      language: "en-US",
      watch_region: "US",
    },
    {
      next: {
        revalidate: CACHE_DURATION.DAILY,
        tags: [`watch-providers-movie-list`],
      },
    }
  );
}

export async function getProviderMovies(
  providerId: number,
  options?: DiscoverMovieOptions
): Promise<DiscoverMovieResponse | null> {
  return tmdb<DiscoverMovieOptions>(
    `discover/movie`,
    {
      with_watch_providers: providerId.toString(),
      watch_region: "US",
      sort_by: "vote_average.desc",
      ...(options
        ? Object.fromEntries(
            Object.entries(options).map(([k, v]) => [k, v?.toString()])
          )
        : {}),
    },
    {
      next: {
        revalidate: CACHE_DURATION.DAILY,
        tags: [`provider-movies-${providerId}`],
      },
    }
  );
}

