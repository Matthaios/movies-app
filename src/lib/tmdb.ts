/**
 * DEPRECATED: This file is kept for backwards compatibility only.
 * All functionality has been moved to feature-based modules.
 * Please update imports to use the new structure:
 *
 * @example
 * // Old: import { getMovie } from "@/lib/tmdb"
 * // New: import { getMovie } from "@/features/movies"
 */

// Re-export from features for backwards compatibility
export * from "@/features/movies/types";
export * from "@/features/movies/api";
export * from "@/features/search/types";
export * from "@/features/search/api";
export * from "@/features/discovery/types";
export * from "@/features/discovery/api";
export * from "@/features/filters/types";
export * from "@/features/filters/api";
export * from "@/features/favourites/types";
