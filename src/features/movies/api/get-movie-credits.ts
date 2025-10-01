"server-only";

import { tmdb, CACHE_DURATION } from "@/lib/api/tmdb-client";
import { TMDBApiError } from "@/lib/errors";
import type { Credits } from "../types";

export async function getMovieCredits(id: string): Promise<Credits | null> {
  try {
    return await tmdb(`movie/${id}/credits`, null, {
      next: {
        revalidate: CACHE_DURATION.WEEKLY,
        tags: [`movie-${id}-credits`],
      },
    });
  } catch (error) {
    if (error instanceof TMDBApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
}

