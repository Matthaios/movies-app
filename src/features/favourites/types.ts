import type { Movie } from "../movies/types";

// Limited favourite data structure for local storage
export type FavouriteMovie = Pick<
  Movie,
  "id" | "title" | "overview" | "poster_path" | "release_date"
>;

