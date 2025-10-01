import { useLocalStorage } from "usehooks-ts";
import type { FavouriteMovie } from "../types";

export const useFavourites = () => {
  const [favourites, setValue] = useLocalStorage<FavouriteMovie[]>(
    "favourites",
    []
  );

  function addFavourite(movie: FavouriteMovie) {
    setValue((prevValue) => {
      if (prevValue.some((favourite) => favourite.id === movie.id)) {
        return prevValue;
      }
      return [...prevValue, movie];
    });
  }

  function removeFavourite(movieId: number) {
    setValue((prevValue) => prevValue.filter((movie) => movie.id !== movieId));
  }

  function isFavourite(movieId: number) {
    return favourites.some((movie) => movie.id === movieId);
  }

  return {
    favourites,
    addFavourite,
    removeFavourite,
    isFavourite,
  };
};

