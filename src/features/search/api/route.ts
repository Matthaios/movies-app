import { NextRequest } from "next/server";
import { searchMovies } from "./search-movies";
import { apiSuccess, apiError } from "@/lib/api/response";

export async function GET(request: NextRequest) {
  try {
    console.log("Search API request received");
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q");
    const page = searchParams.get("page") || "1";

    if (!query || query.trim().length === 0) {
      return apiError("Query parameter is required", 400);
    }

    const results = await searchMovies(query, parseInt(page));

    if (!results) {
      return apiError("Failed to fetch search results", 500);
    }

    return apiSuccess(results);
  } catch (error) {
    console.error("Search API error:", error);
    return apiError("Internal server error", 500, error);
  }
}

