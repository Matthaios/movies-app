import type { operations } from "@/lib/types_v3";

// ============================================================================
// SEARCH API TYPES
// ============================================================================
export type SearchMovieResponse =
  operations["search-movie"]["responses"][200]["content"]["application/json"];
export type SearchMovieResult = NonNullable<SearchMovieResponse["results"]>[0];
export type SearchResult = SearchMovieResult; // Alias for convenience

