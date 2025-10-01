import type { operations } from "@/lib/types_v3";

// ============================================================================
// MOVIE DETAILS API TYPES
// ============================================================================
export type Movie =
  operations["movie-details"]["responses"][200]["content"]["application/json"];
export type Credits =
  operations["movie-credits"]["responses"][200]["content"]["application/json"];
export type Cast = NonNullable<Credits["cast"]>[0];

// ============================================================================
// DISCOVER MOVIE API TYPES
// ============================================================================
export type DiscoverMovieResponse =
  operations["discover-movie"]["responses"][200]["content"]["application/json"];
export type DiscoverMovieOptions =
  operations["discover-movie"]["parameters"]["query"];
export type DiscoverMovieResult = NonNullable<DiscoverMovieResponse["results"]>[0];
export type DiscoverResult = DiscoverMovieResult; // Backward compatibility alias

