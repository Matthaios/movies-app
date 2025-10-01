import {
  getMostWatchedMovies,
  type MostWatchedMoviesFilters,
} from "@/features/filters";
import { getMovieGenres } from "@/features/discovery";
import { MostWatchedClient } from "@/features/filters";

export default async function MostWatched({
  searchParams,
}: {
  searchParams: Promise<MostWatchedMoviesFilters>;
}) {
  // Preload
  const [genresData, placeholderMoviesData] = await Promise.all([
    getMovieGenres(),
    getMostWatchedMovies({ page: 1 }),
  ]);

  const searchFilters = await searchParams;

  const genres = genresData?.genres || [];
  const placeholderMovies = placeholderMoviesData?.results || [];

  return (
    <MostWatchedClient
      genres={genres}
      placeholderMovies={placeholderMovies}
      initialFilters={searchFilters}
    />
  );
}
