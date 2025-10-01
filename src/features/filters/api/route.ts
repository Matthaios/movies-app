import { getMostWatchedMovies } from "./get-most-watched";
import { apiSuccess, apiError } from "@/lib/api/response";
import type { MostWatchedMoviesFilters } from "../types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: MostWatchedMoviesFilters = {
      page: parseInt(searchParams.get("page") || "1"),
      releaseYear: searchParams.get("releaseYear")
        ? parseInt(searchParams.get("releaseYear")!)
        : undefined,
      genreId: searchParams.get("genreId")
        ? parseInt(searchParams.get("genreId")!)
        : undefined,
      minScore: searchParams.get("minScore")
        ? parseFloat(searchParams.get("minScore")!)
        : undefined,
      maxScore: searchParams.get("maxScore")
        ? parseFloat(searchParams.get("maxScore")!)
        : undefined,
    };

    const result = await getMostWatchedMovies(filters);

    if (!result) {
      return apiError("Failed to fetch most watched movies", 500);
    }

    return apiSuccess(result);
  } catch (error) {
    console.error("Most watched API error:", error);
    return apiError("Internal server error", 500, error);
  }
}

