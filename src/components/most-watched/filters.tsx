"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { YearPicker } from "@/components/ui/year-picker";
import { X, Filter } from "lucide-react";
import { MostWatchedMoviesFilters } from "@/features/filters/types";

interface MostWatchedFiltersProps {
  genres?: Array<{ id: number; name: string }>;
  onMobileSheetClose?: () => void;
  filters: MostWatchedMoviesFilters;
  ratingRange: [number, number];
  hasActiveFilters: boolean;
  handleFilterChange: (
    key: keyof MostWatchedMoviesFilters,
    value: string | number | undefined
  ) => void;
  handleYearChange: (year: number | undefined) => void;
  handleRatingChange: (value: number[]) => void;
  clearFilters: () => void;
}

function DesktopFilterRow({
  genres,
  filters,
  ratingRange,
  handleFilterChange,
  handleYearChange,
  handleRatingChange,
}: {
  genres: Array<{ id: number; name: string }>;
  filters: MostWatchedMoviesFilters;
  ratingRange: [number, number];
  handleFilterChange: (
    key: keyof MostWatchedMoviesFilters,
    value: string | number | undefined
  ) => void;
  handleYearChange: (year: number | undefined) => void;
  handleRatingChange: (value: number[]) => void;
}) {
  return (
    <div className="flex items-center gap-6">
      {/* Year Filter */}
      <div className="flex items-center gap-2 min-w-[140px]">
        <Label className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          Year:
        </Label>
        <YearPicker
          value={filters.releaseYear}
          onValueChange={handleYearChange}
          placeholder="Any"
        />
      </div>

      {/* Genre Filter */}
      <div className="flex items-center gap-2 min-w-[160px]">
        <Label className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          Genre:
        </Label>
        <Select
          value={filters.genreId?.toString() || undefined}
          onValueChange={(value) =>
            handleFilterChange("genreId", value ? parseInt(value) : undefined)
          }
        >
          <SelectTrigger className="w-full h-9">
            <SelectValue
              className="opacity-100 placeholder:opacity-100"
              placeholder="Any"
            />
          </SelectTrigger>
          <SelectContent>
            {genres.map((genre) => (
              <SelectItem key={genre.id} value={genre.id.toString()}>
                {genre.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Score Range Filter */}
      <div className="flex items-center gap-3 flex-1 min-w-[280px]">
        <Label className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          Score:
        </Label>
        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs text-muted-foreground min-w-[20px]">
            {ratingRange[0]}
          </span>
          <Slider
            value={ratingRange}
            onValueChange={handleRatingChange}
            max={10}
            min={0}
            step={0.1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground min-w-[20px]">
            {ratingRange[1]}
          </span>
        </div>
      </div>
    </div>
  );
}

function MobileFilterContent({
  genres,
  filters,
  ratingRange,
  handleFilterChange,
  handleYearChange,
  handleRatingChange,
}: {
  genres: Array<{ id: number; name: string }>;
  filters: MostWatchedMoviesFilters;
  ratingRange: [number, number];
  handleFilterChange: (
    key: keyof MostWatchedMoviesFilters,
    value: string | number | undefined
  ) => void;
  handleYearChange: (year: number | undefined) => void;
  handleRatingChange: (value: number[]) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 grid-cols-1">
        {/* Year Filter */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Release Year
          </h3>
          <YearPicker
            value={filters.releaseYear}
            onValueChange={handleYearChange}
            placeholder="Select year"
          />
        </div>

        {/* Genre Filter */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Genre
          </h3>
          <div className="space-y-3">
            <Select
              value={filters.genreId?.toString() || undefined}
              onValueChange={(value) =>
                handleFilterChange(
                  "genreId",
                  value ? parseInt(value) : undefined
                )
              }
            >
              <SelectTrigger className="w-full h-10">
                <SelectValue
                  className="opacity-100 placeholder:opacity-100"
                  placeholder="All Genres"
                />
              </SelectTrigger>
              <SelectContent>
                {genres.map((genre) => (
                  <SelectItem key={genre.id} value={genre.id.toString()}>
                    <span className="font-semibold">{genre.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Score Range Filter */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Score Range
          </h3>
          <div className="space-y-3">
            <div className="px-2">
              <Slider
                value={ratingRange}
                onValueChange={handleRatingChange}
                max={10}
                min={0}
                step={0.1}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MostWatchedFilters({
  genres = [],
  onMobileSheetClose,
  filters,
  ratingRange,
  hasActiveFilters,
  handleFilterChange,
  handleYearChange,
  handleRatingChange,
  clearFilters,
}: MostWatchedFiltersProps) {
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  return (
    <div className="mb-8">
      {/* Desktop Layout - Always Visible */}
      <div className="hidden md:block p-6 bg-muted/20 rounded-xl border shadow-sm">
        <div className="flex items-center gap-6">
          <h3 className="text-lg font-semibold text-foreground whitespace-nowrap">
            Filters
          </h3>
          <DesktopFilterRow
            genres={genres}
            filters={filters}
            ratingRange={ratingRange}
            handleFilterChange={handleFilterChange}
            handleYearChange={handleYearChange}
            handleRatingChange={handleRatingChange}
          />
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="hover:bg-destructive hover:text-destructive-foreground ml-auto"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Layout - Sheet/Sidebar */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Filter Movies</h3>
            <p className="text-sm text-muted-foreground">Tap to open filters</p>
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
            <Sheet open={isMobileSheetOpen} onOpenChange={setIsMobileSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters{" "}
                  {hasActiveFilters &&
                    `(${
                      Object.values(filters).filter((v) => v !== undefined)
                        .length
                    })`}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-96 p-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-center justify-between p-4 border-b">
                    <div>
                      <h2 className="text-lg font-semibold">Filter Movies</h2>
                      <p className="text-sm text-muted-foreground">
                        Refine your movie search
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 overflow-y-auto p-4">
                    <MobileFilterContent
                      genres={genres}
                      filters={filters}
                      ratingRange={ratingRange}
                      handleFilterChange={handleFilterChange}
                      handleYearChange={handleYearChange}
                      handleRatingChange={handleRatingChange}
                    />
                  </div>

                  {/* Footer with See Results Button */}
                  <div className="p-4 border-t bg-muted/30 space-y-3">
                    <Button
                      className="w-full"
                      onClick={() => {
                        setIsMobileSheetOpen(false);
                        onMobileSheetClose?.();
                      }}
                    >
                      See Results
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Tap outside or swipe to close
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
}

