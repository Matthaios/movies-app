"use client";

import { MovieImage } from "@/components/images/Image";
import { DiscoverMovieResult } from "@/lib/tmdb";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Star } from "lucide-react";
import { FavouriteButton } from "@/components/favourite-button";
import { FavouriteMovie } from "@/hooks/useFavourites";

export function MovieCard({
  movie,
}: {
  movie: DiscoverMovieResult;
}) {
  // Convert Movie to FavouriteMovie type for favourites
  const movieForFavourite: FavouriteMovie = {
    id: movie.id,
    title: movie.title || "",
    overview: movie.overview || "",
    poster_path: movie.poster_path || undefined,
    release_date: movie.release_date || "",
  };
  return (
    <Card key={movie.id} className="py-0 relative">
      <Link href={`/movie/${movie.id}`} className="block">
        <div className=" aspect-[9/16]  relative bg-muted group">
          {movie.poster_path ? (
            <MovieImage
              type="poster"
              src={movie.poster_path}
              tmdbSize={"original"}
              alt={movie.title || "Movie poster"}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-sm">
                No poster available
              </span>
            </div>
          )}

          {!movie.poster_path && (
            <div className="absolute bg-black/50 text-white bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg font-bold truncate">{movie.title}</h3>
              <p className="text-sm text-white">
                {movie.release_date
                  ? new Date(movie.release_date).getFullYear()
                  : "N/A"}
              </p>
              <p className="text-sm text-white flex items-center gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{" "}
                {movie.vote_average.toFixed(1)} (
                {movie.vote_count.toLocaleString()})
              </p>
            </div>
          )}
        </div>
      </Link>

      {/* Favourite Button - Outside of Link */}
      <FavouriteButton
        movie={movieForFavourite}
        size="lg"
        alwaysVisible={true}
        className="absolute -top-2 right-2 z-10"
      />
    </Card>
  );
}

