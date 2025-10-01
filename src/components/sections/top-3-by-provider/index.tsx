import { getProviderMovies, listWatchProvidersMovie } from "@/lib/tmdb";
import { Container } from "@/components/elements/container";
import { Section } from "@/components/elements/section";
import { Provider } from "./context";
import Movies from "@/components/sections/top-3-by-provider/Movies";
import SelectProvider from "@/components/sections/top-3-by-provider/Selector";
import { Heading } from "@/components/elements/heading";
import { Text } from "@/components/elements/text";

export default async function Top3ByProviders() {
  const watchProviders = await listWatchProvidersMovie();

  const topProviders = watchProviders?.results
    ?.sort(
      (a, b) =>
        (a?.display_priorities?.US || 0) - (b?.display_priorities?.US || 0)
    )
    ?.slice(0, 10);

  const initialMovies = await getProviderMovies(
    topProviders?.[0]?.provider_id ?? 0,
    {
      year: 2025,
    }
  );
  return (
    <Section top="sm" bottom="sm">
      <Container>
        <Provider
          providers={topProviders ?? []}
          initialProvider={topProviders?.[0]?.provider_id ?? 0}
          initialMovies={initialMovies}
        >
          <Heading headingSize="h2" as="h2">
            Streaming services on Movies
          </Heading>
          <Text className="mb-4">
            Top 3 movies sorted by streaming services! In this case 2025.
            movies.{" "}
          </Text>


          <Movies />
        </Provider>
      </Container>
    </Section>
  );
}

