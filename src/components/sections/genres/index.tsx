import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Section } from "@/components/elements/section";
import { Badge } from "@/components/ui/badge";
import { getMovieGenres } from "@/lib/tmdb";
import { MoviesByGenre } from "./MoviesByGenre";
import React, { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { MoviesByGenreSkeleton } from "./MoviesByGenreSkeleton";

export async function GenresSection() {
  const genres = await getMovieGenres();
  return (
    <Section>
      <Container>
        <Heading headingSize="h2" as="h2">
          Movies by Genres
        </Heading>

        <div className="grid gap-6 md:grid-cols-[auto_1fr]">
          {genres?.genres?.slice(0, 10).map((genre) => (
            <React.Fragment key={genre.id}>
              <Heading headingSize="h3" as="h3">
                {genre.name}
              </Heading>

              <Suspense fallback={<MoviesByGenreSkeleton genreId={genre.id} />}>
                <MoviesByGenre genreId={genre.id} />
              </Suspense>
            </React.Fragment>
          ))}
        </div>
      </Container>
    </Section>
  );
}

