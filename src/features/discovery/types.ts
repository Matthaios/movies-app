import type { operations } from "@/lib/types_v3";
import type { DiscoverMovieResponse, DiscoverMovieOptions } from "../movies/types";

// ============================================================================
// GENRE API TYPES
// ============================================================================
export type MovieGenresResponse =
  operations["genre-movie-list"]["responses"][200]["content"]["application/json"];
export type Genre = NonNullable<MovieGenresResponse["genres"]>[0];

// ============================================================================
// WATCH PROVIDERS API TYPES
// ============================================================================
export type WatchProvidersMovieResponse =
  operations["watch-providers-movie-list"]["responses"][200]["content"]["application/json"];
export type WatchProviderMovieList = NonNullable<WatchProvidersMovieResponse["results"]>[0];

// Re-export for convenience
export type { DiscoverMovieResponse, DiscoverMovieOptions };

