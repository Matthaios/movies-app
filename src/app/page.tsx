import { Top3ByProviders, LatestMovies, GenresSection } from "@/features/discovery";
import { Suspense } from "react";


export default async function Home() {
  return (
    <>
        <h1 className="sr-only">Movie Database - Latest Movies, Streaming Services, and Genres</h1>
      <LatestMovies />
      <Suspense>
        <Top3ByProviders />
      </Suspense>
      <GenresSection />
    </>
  );
}

