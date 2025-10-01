"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useFavourites, type FavouriteMovie } from "@/hooks/useFavourites";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface FavouriteButtonProps {
  movie: FavouriteMovie;
  className?: string;
  size?: "sm" | "default" | "lg";
  onClick?: (e: React.MouseEvent) => void;
  alwaysVisible?: boolean;
}

export function FavouriteButton({
  movie,
  className,
  size = "default",
  onClick,
  alwaysVisible = false,
}: FavouriteButtonProps) {
  const { addFavourite, removeFavourite, isFavourite } = useFavourites();
  const favourited = isFavourite(movie.id);

  const handleToggleFavourite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (favourited) {
      removeFavourite(movie.id);
    } else {
      addFavourite(movie);
    }

    // Call custom onClick if provided
    if (onClick) {
      onClick(e);
    }
  };

  const iconSize =
    size === "lg" ? "w-6 h-6" : size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <Button
      variant="link"
      onClick={handleToggleFavourite}
      className={cn(
        "p-0 border-0 bg-transparent cursor-pointer transition-all duration-200 hover:scale-110 focus:outline-none outline-none hover:outline-none rounded focus:ring-0 focus:ring-transparent",
        alwaysVisible && "opacity-100",
        !alwaysVisible && !favourited && "opacity-0 group-hover:opacity-100",
        className
      )}
      aria-label={favourited ? "Remove from favourites" : "Add to favourites"}
    >
      {favourited ? (
        <BookmarkCheck
          className={cn(iconSize, "text-yellow-500 fill-yellow-500")}
        />
      ) : (
        <Bookmark className={cn(iconSize, "text-gray-500 fill-gray-500")} />
      )}
    </Button>
  );
}

