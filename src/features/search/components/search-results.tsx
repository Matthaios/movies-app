"use client";

import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Text } from "@/components/elements/text";
import { MovieCard, InfiniteMovieSkeleton } from "@/features/movies";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { useSearch } from "../hooks/use-search";
import { QueryErrorFallback } from "@/components/ui/query-error-fallback";

interface SearchResultsProps {
  initialQuery?: string;
  initialPage?: number;
}

export function SearchResults({ initialQuery = "", initialPage = 1 }: SearchResultsProps) {
  const {
    isLoading,
    error,
    query,
    currentPage,
    results,
    totalPages,
    totalResults,
    handlePageChange,
    handleFocusSearchBar,
    refetch,
  } = useSearch(initialQuery, initialPage);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 7;

    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("ellipsis-start");
      }

      // Show current page and surrounding pages
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("ellipsis-end");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <Container className="py-8">
      <div className="mb-8">
        <Heading headingSize="h2" as="h1">
          Search Results
        </Heading>
        {query && (
          <Text className="text-muted-foreground">
            Showing results for &quot;{query}&quot;
            {totalResults > 0 && (
              <span className="ml-2">
                ({totalResults.toLocaleString()} {totalResults === 1 ? "result" : "results"})
              </span>
            )}
          </Text>
        )}
      </div>

      {/* No query state */}
      {!query && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <div className="rounded-full bg-muted p-8 mb-6">
            <Search className="h-16 w-16 text-muted-foreground" />
          </div>
          <Heading headingSize="h2">
            Start Your Movie Search
          </Heading>
          <Text className="text-muted-foreground mb-6 max-w-md">
            Enter a movie title in the search bar above to discover your next favorite film.
          </Text>
          <Button
            onClick={handleFocusSearchBar}
            size="lg"
            className="gap-2"
          >
            <Search className="h-5 w-5" />
            Search Movies
          </Button>
        </div>
      )}

      {/* Loading state */}
      {isLoading && query && <InfiniteMovieSkeleton />}

      {/* Error state */}
      {error && (
        <QueryErrorFallback
          message={error?.message || "Failed to fetch search results. Please try again."}
          onRetry={() => refetch()}
        />
      )}

      {/* No results state */}
      {!isLoading && !error && query && results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="rounded-full bg-muted p-4 mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No results found</h3>
          <p className="text-muted-foreground">
            No movies found for &quot;{query}&quot;. Try a different search term.
          </p>
        </div>
      )}

      {/* Results grid */}
      {!isLoading && !error && results.length > 0 && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {results.map((movie) => (
              movie && <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage > 1) handlePageChange(currentPage - 1);
                      }}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {getPageNumbers().map((pageNum, idx) => {
                    if (typeof pageNum === "string") {
                      return (
                        <PaginationItem key={`${pageNum}-${idx}`}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      );
                    }

                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(pageNum);
                          }}
                          isActive={currentPage === pageNum}
                          className="cursor-pointer"
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage < totalPages)
                          handlePageChange(currentPage + 1);
                      }}
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </Container>
  );
}
