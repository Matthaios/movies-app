import { MovieCardSkeleton } from "@/components/movie/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export async function MoviesByGenreSkeleton() {
  return (
    <div className="w-full">
      <Carousel
        opts={{
          breakpoints: {
            "(min-width: 768px)": {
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
          {Array.from({ length: 10 }).map((_, index) => (
            <CarouselItem
              key={index}
              className="pl-2 md:pl-4 basis-2/5 sm:basis-3/10 md:basis-1/4 lg:basis-2/7 xl:basis-2/11"
            >
              <MovieCardSkeleton />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex h-full rounded-none left-0 bg-gradient-to-r hover:bg-gradient-to-r from-white/50 to-transparent border-none hover:to-white/25 hover:from-white disabled:opacity-0 text-yellow-400" />
        <CarouselNext className="hidden sm:flex h-full rounded-none right-0 bg-gradient-to-l hover:bg-gradient-to-l from-white/50 to-transparent border-none hover:to-white/25 hover:from-white disabled:opacity-0 text-yellow-400" />
      </Carousel>
    </div>
  );
}

