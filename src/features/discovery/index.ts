// API exports
export * from "./api";

// Component exports
export { LatestMovies } from "./components/latest-movies";
export { GenresSection } from "./components/genres/genres-section";
export { MoviesByGenre } from "./components/genres/movies-by-genre";
export { MoviesByGenreSkeleton } from "./components/genres/skeleton";
export { default as Top3ByProviders } from "./components/providers/top-by-provider";
export { default as ProviderMovies } from "./components/providers/provider-movies";
export { default as ProviderSelector } from "./components/providers/provider-selector";
export { Provider, Context as ProviderContext } from "./components/providers/provider-context";

// Type exports
export type {
  MovieGenresResponse,
  Genre,
  WatchProvidersMovieResponse,
  WatchProviderMovieList,
  DiscoverMovieResponse,
  DiscoverMovieOptions,
} from "./types";

