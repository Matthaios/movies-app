"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { DiscoverMovieResponse, DiscoverMovieOptions } from "../types";

export async function getMoviesByGenre(
  genreId: number,
  options?: Omit<DiscoverMovieOptions, "with_genres">
): Promise<DiscoverMovieResponse | null> {
  return tmdb<DiscoverMovieOptions>(
    `discover/movie`,
    {
      with_genres: genreId.toString(),
      sort_by: "popularity.desc",
      include_adult: false,
      include_video: false,
      ...(options
        ? Object.fromEntries(
            Object.entries(options).map(([k, v]) => [k, v?.toString()])
          )
        : {}),
    },
    {
      next: {
        revalidate: CACHE_DURATION.DAILY,
        tags: [`movies-by-genre-${genreId}`],
      },
    }
  );
}

