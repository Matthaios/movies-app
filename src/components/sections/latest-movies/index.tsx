import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Section } from "@/components/elements/section";
import { Text } from "@/components/elements/text";
import { MovieCard } from "@/components/movie/card";
import { getLatestMovies } from "@/lib/tmdb";

export async function LatestMovies() {
  const movies = await getLatestMovies();
  return (
    <Section top="sm" bottom="sm">
      <Container>
        <Heading headingSize="h2" as="h2">Latest Movies</Heading>
        <Text className="mb-4">Newest movies </Text>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies?.results?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
