"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useDebounceValue } from "usehooks-ts";
import { useRouter, useSearchParams } from "next/navigation";
import { MostWatchedFilters } from "@/components/most-watched/filters";
import { MostWatchedMoviesFilters } from "../types";
import { Genre } from "@/features/discovery/types";

// Define default filter values
const defaultFilters: MostWatchedMoviesFilters = {
  releaseYear: undefined,
  genreId: undefined,
  minScore: 0,
  maxScore: 10,
};

interface FiltersProps {
  genres: Genre[];
  initialFilters: MostWatchedMoviesFilters;
  onFiltersChange: (filters: MostWatchedMoviesFilters) => void;
}

export function Filters({ genres, initialFilters, onFiltersChange }: FiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize filters from URL search params
  const getInitialFilters = (): MostWatchedMoviesFilters => {
    const filters: MostWatchedMoviesFilters = {};

    const releaseYear = searchParams.get("releaseYear");
    if (releaseYear) {
      filters.releaseYear = parseInt(releaseYear);
    }

    const genreId = searchParams.get("genreId");
    if (genreId) {
      filters.genreId = parseInt(genreId);
    }

    const minScore = searchParams.get("minScore");
    if (minScore) {
      filters.minScore = parseFloat(minScore);
    }

    const maxScore = searchParams.get("maxScore");
    if (maxScore) {
      filters.maxScore = parseFloat(maxScore);
    }

    return filters;
  };

  const [filters, setFilters] = useState<MostWatchedMoviesFilters>(() => {
    // Merge URL params with initial filters, URL params take precedence
    return {
      releaseYear: initialFilters.releaseYear,
      genreId: initialFilters.genreId,
      minScore: initialFilters.minScore,
      maxScore: initialFilters.maxScore,
      ...getInitialFilters()
    };
  });

  // UI state for immediate visual feedback
  const [ratingRange, setRatingRange] = useState<[number, number]>([
    initialFilters.minScore ?? 0,
    initialFilters.maxScore ?? 10,
  ]);
  
  // Debounced state for actual query updates
  const [debouncedRatingRange] = useDebounceValue(ratingRange, 500);

  // Function to update URL search params
  const updateURLParams = useCallback((newFilters: MostWatchedMoviesFilters) => {
    const params = new URLSearchParams(searchParams.toString());

    // Clear existing filter params
    params.delete("releaseYear");
    params.delete("genreId");
    params.delete("minScore");
    params.delete("maxScore");

    // Add new filter params
    if (newFilters.releaseYear !== undefined) {
      params.set("releaseYear", newFilters.releaseYear.toString());
    }
    if (newFilters.genreId !== undefined) {
      params.set("genreId", newFilters.genreId.toString());
    }
    if (newFilters.minScore !== undefined) {
      params.set("minScore", newFilters.minScore.toString());
    }
    if (newFilters.maxScore !== undefined) {
      params.set("maxScore", newFilters.maxScore.toString());
    }

    // Update URL without causing a page refresh
    router.replace(`/most-watched?${params.toString()}`, { scroll: false });
  }, [searchParams, router]);

  const handleFilterChange = useCallback(
    (key: keyof MostWatchedMoviesFilters, value: string | number | undefined) => {
      const newFilters = {
        ...filters,
        [key]: value === "" ? undefined : value,
      };
      setFilters(newFilters);
      onFiltersChange(newFilters);
      updateURLParams(newFilters);
    },
    [filters, onFiltersChange, updateURLParams]
  );


  // Apply debounced rating changes to query
  useEffect(() => {
    const [min, max] = debouncedRatingRange;
    setFilters((prevFilters) => {
      const newFilters = {
        ...prevFilters,
        minScore: min,
        maxScore: max,
      };
      onFiltersChange(newFilters);
      updateURLParams(newFilters);
      return newFilters;
    });
  }, [debouncedRatingRange, onFiltersChange, updateURLParams]);

  const handleYearChange = useCallback(
    (year: number | undefined) => {
      handleFilterChange("releaseYear", year);
    },
    [handleFilterChange]
  );

  const handleRatingChange = useCallback(
    (value: number[]) => {
      // Update UI immediately for real-time feedback
      setRatingRange([value[0], value[1]]);
    },
    []
  );

  const clearFilters = useCallback(() => {
    const clearedFilters = { ...defaultFilters };
    setFilters(clearedFilters);
    setRatingRange([0, 10]);
    onFiltersChange(clearedFilters);
    updateURLParams(clearedFilters);
  }, [onFiltersChange, updateURLParams]);

  // Check if any filter differs from default values
  const hasActiveFilters = Object.keys(filters).some(
    (key) => filters[key as keyof MostWatchedMoviesFilters] !== defaultFilters[key as keyof MostWatchedMoviesFilters]
  );

  return (
    <MostWatchedFilters
      genres={genres.filter((genre): genre is Genre & { name: string } => Boolean(genre.name))}
      onMobileSheetClose={() => {
        // The filters will automatically trigger a new API call when they change
        // This callback is just for any additional cleanup if needed
      }}
      filters={filters}
      ratingRange={ratingRange}
      hasActiveFilters={hasActiveFilters}
      handleFilterChange={handleFilterChange}
      handleYearChange={handleYearChange}
      handleRatingChange={handleRatingChange}
      clearFilters={clearFilters}
    />
  );
}

