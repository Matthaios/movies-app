import React, { Suspense } from "react";
import { SearchResults } from "@/features/search";
import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { InfiniteMovieSkeleton } from "@/features/movies";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const page = parseInt(params.page || "1", 10);

  return (
    <Suspense fallback={
      <Container className="py-8">
        <div className="mb-8">
          <Heading headingSize="h2" as="h1">
            Search Results
          </Heading>
        </div>
        <InfiniteMovieSkeleton />
      </Container>
    }>
      <SearchResults initialQuery={query} initialPage={page} />
    </Suspense>
  );
}

