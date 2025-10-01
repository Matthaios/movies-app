"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import { TMDBApiError } from "@/lib/errors";
import type { Movie } from "../types";

export async function getMovie(id: string): Promise<Movie | null> {
  try {
    return await tmdb(`movie/${id}`, null, {
      next: {
        revalidate: CACHE_DURATION.DAILY,
        tags: [`movie-${id}`],
      },
    });
  } catch (error) {
    if (error instanceof TMDBApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
}

