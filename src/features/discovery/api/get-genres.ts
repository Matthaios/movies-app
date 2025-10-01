"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import type { MovieGenresResponse } from "../types";

export async function getMovieGenres(): Promise<MovieGenresResponse | null> {
  return tmdb(
    `genre/movie/list`,
    {
      language: "en-US",
    },
    {
      next: {
        revalidate: CACHE_DURATION.WEEKLY,
        tags: ["movie-genres"],
      },
    }
  );
}

