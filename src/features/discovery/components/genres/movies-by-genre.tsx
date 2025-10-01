import { MovieCard } from "@/features/movies";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getMoviesByGenre } from "../../api";
import type { DiscoverMovieResult } from "@/features/movies/types";

export async function MoviesByGenre({ genreId }: { genreId: number }) {
  const response = await getMoviesByGenre(genreId);

  if (!response || !response.results) {
    return (
      <div className="w-full text-center py-8">
        <p className="text-muted-foreground">No movies found for this genre.</p>
      </div>
    );
  }

  const movies = response.results;

  return (
    <div className="w-full">
      <Carousel
        opts={{
          slidesToScroll: 2,
          breakpoints: {
            "(min-width:640px)": {
              slidesToScroll: 3,
            },
            "(min-width: 1024px)": {
              slidesToScroll: 4,
            },
          },
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {movies.map((movie: DiscoverMovieResult) => (
            <CarouselItem
              key={movie.id}
              className="pl-2 md:pl-4 basis-2/5 sm:basis-3/10 md:basis-1/4 lg:basis-2/7 xl:basis-2/11"
            >
              <MovieCard movie={movie} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="w-12 hidden sm:flex h-full rounded-none left-0 bg-gradient-to-r hover:bg-gradient-to-r from-white/50 to-transparent border-none  hover:from-white disabled:opacity-0 text-yellow-400" />
        <CarouselNext className="w-12 hidden sm:flex h-full rounded-none right-0 bg-gradient-to-l hover:bg-gradient-to-l from-white/50 to-transparent border-none  hover:from-white disabled:opacity-0 text-yellow-400" />
      </Carousel>
    </div>
  );
}

