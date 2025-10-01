"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, ChevronDown, Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/elements/container";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Command,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverAnchor,
} from "@/components/ui/popover";
import type { SearchResult, SearchMovieResponse } from "@/lib/tmdb";
import { useFavourites } from "@/hooks/useFavourites";
import { FavouriteButton } from "@/components/favourite-button";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isDropdownFocused, setIsDropdownFocused] = useState(false);
  const [isFavouritesOpen, setIsFavouritesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);

  const isMobile = useIsMobile();
  const isOnSearchPage = pathname === "/search";

  const { favourites } = useFavourites();

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Initialize search query from URL parameter and clear when not on search page
  useEffect(() => {
    const qParam = searchParams.get("q");
    if (qParam) {
      setSearchQuery(qParam);
    } else if (!isOnSearchPage) {
      // Clear search query when navigating away from search page
      setSearchQuery("");
    }
  }, [searchParams, isOnSearchPage]);

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim().length > 2) {
        // If on search page, update URL params instead of showing dropdown
        if (isOnSearchPage) {
          const params = new URLSearchParams(searchParams.toString());
          params.set("q", searchQuery);
          router.replace(`/search?${params.toString()}`);
          return;
        }

        // Otherwise, fetch results and show dropdown
        try {
          const response = await fetch(
            `/api/search?q=${encodeURIComponent(searchQuery)}`
          );
          if (response.ok) {
            const responseData = await response.json();
            const data: SearchMovieResponse = responseData.data;
            setSearchResults(data?.results || []);
            setIsSearchOpen(true);
            setHasNavigated(false); // Reset navigation state when results change
          } else {
            setSearchResults([]);
            setIsSearchOpen(false);
          }
        } catch (error) {
          console.error("Search error:", error);
          setSearchResults([]);
          setIsSearchOpen(false);
        }
      } else {
        // If on search page and query is cleared, update URL
        if (isOnSearchPage && searchQuery.trim().length === 0) {
          router.replace("/search");
        }
        setSearchResults([]);
        // Show dropdown for empty/short queries when focused (not on search page)
        if (isSearchFocused && !isOnSearchPage) {
          setIsSearchOpen(true);
        } else {
          setIsSearchOpen(false);
        }
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, isOnSearchPage, router, searchParams, isSearchFocused]);

  // Handle movie selection
  const handleSelectMovie = (movieId: number) => {
    router.push(`/movie/${movieId}`);
    setIsSearchOpen(false);
    setHasNavigated(false);
    searchInputRef.current?.blur();
  };

  // Handle Enter key on search input
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isSearchOpen || searchResults.length === 0) {
      // No results or popover closed - redirect to search page
      if (e.key === "Enter" && searchQuery.trim()) {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
        setIsSearchOpen(false);
        searchInputRef.current?.blur();
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
      return;
    }

    // Handle keyboard navigation
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      setHasNavigated(true); // Mark that user has navigated
      return; // Let Command component handle navigation
    }

    if (e.key === "Enter") {
      if (hasNavigated) {
        // User has navigated - let Command handle selection
        return;
      } else {
        // User hasn't navigated - redirect to search page
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
        setIsSearchOpen(false);
        setHasNavigated(false);
        searchInputRef.current?.blur();
      }
    } else if (e.key === "Escape") {
      setIsSearchOpen(false);
      setHasNavigated(false);
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <nav className=" ">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-xl font-bold">THE MOVIES APP</span>
              </Link>
            </div>

            {/* Search Combobox */}
            <div className="flex-1 max-w-md mx-8">
              <Popover
                open={isSearchOpen && !isOnSearchPage && (isSearchFocused || isDropdownFocused)}
                onOpenChange={(open) => {
                  if (!open) {
                    setIsSearchOpen(false);
                    setIsDropdownFocused(false);
                  }
                }}
              >
                <Command
                  shouldFilter={false}
                  loop
                  className="rounded-lg border-none shadow-none"
                >
                  <PopoverAnchor asChild>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
                      <input
                        ref={searchInputRef}
                        id="navbar-search-input"
                        type="text"
                        placeholder="Search movies..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        onFocus={() => {
                          setIsSearchFocused(true);
                          if (!isOnSearchPage) {
                            setIsSearchOpen(true);
                          }
                        }}
                        onBlur={() => {
                          // Delay blur to allow for dropdown interaction
                          setTimeout(() => {
                            if (!isDropdownFocused) {
                              setIsSearchFocused(false);
                              setIsSearchOpen(false);
                            }
                          }, 150);
                        }}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                  </PopoverAnchor>
                  <PopoverContent
                    className="w-full  p-0"
                    align={  "center"}

                    onOpenAutoFocus={(e) => e.preventDefault()}
                    onMouseEnter={() => setIsDropdownFocused(true)}
                    onMouseLeave={() => setIsDropdownFocused(false)}
                  >
                    <CommandList>
                      <CommandEmpty className=" lg:w-(--radix-popover-trigger-width)">
                        {searchQuery.trim().length === 0 ? (
                          <div className="flex flex-col w-full items-center justify-center py-6 px-4">
                            <Search className="h-8 w-8 text-muted-foreground mb-2" />
                            <p className="text-sm font-medium text-foreground mb-1">
                              Start typing to search for movies
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Enter at least 3 characters to see results
                            </p>
                          </div>
                        ) : searchQuery.trim().length < 3 ? (
                          <div className="flex flex-col  lg:w-(--radix-popover-trigger-width) items-center justify-center py-6 px-4">
                            <Search className="h-8 w-8 text-muted-foreground mb-2" />
                            <p className="text-sm font-medium text-foreground mb-1">
                              Keep typing...
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Type {3 - searchQuery.trim().length} more character{3 - searchQuery.trim().length !== 1 ? 's' : ''} to search
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-col  lg:w-(--radix-popover-trigger-width) items-center justify-center py-6 px-4">
                            <Search className="h-8 w-8 text-muted-foreground mb-2" />
                            <p className="text-sm font-medium text-foreground mb-1">
                              No movies found for &quot;{searchQuery}&quot;
                            </p>
                            <p className="text-xs text-muted-foreground mb-3">
                              Press Enter to see all results
                            </p>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
                                setIsSearchOpen(false);
                                searchInputRef.current?.blur();
                              }}
                              className="text-xs"
                            >
                              Search &quot;{searchQuery}&quot;
                            </Button>
                          </div>
                        )}
                      </CommandEmpty>
                      <CommandGroup>
                        {searchResults.map((movie) => (
                          <CommandItem
                            key={movie.id}
                            value={movie.id.toString()}
                            onSelect={() => handleSelectMovie(movie.id)}
                            className="flex items-center space-x-3 p-2 cursor-pointer"
                          >
                            {movie.poster_path ? (
                              <Image
                                src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                                alt={movie.title || "Unknown"}
                                width={48}
                                height={64}
                                className="w-12 h-16 object-cover rounded"
                              />
                            ) : (
                              <div className="w-12 h-16 bg-muted flex items-center justify-center rounded">
                                <span className="text-xs text-muted-foreground">
                                  No Image
                                </span>
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">
                                {movie.title}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {movie.release_date
                                  ? new Date(movie.release_date).getFullYear()
                                  : "N/A"}
                              </p>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                      {searchResults.length > 0 && (
                        <>
                          <Separator className="my-1" />
                          <div className="p-2">
                            <Button
                              variant="ghost"
                              className="w-full justify-between hover:bg-accent"
                              onClick={() => {
                                router.push(
                                  `/search?q=${encodeURIComponent(
                                    searchQuery
                                  )}&page=2`
                                );
                                setIsSearchOpen(false);
                                searchInputRef.current?.blur();
                              }}
                            >
                              <span className="text-sm font-medium">
                                View more results
                              </span>
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </div>
                        </>
                      )}
                    </CommandList>
                  </PopoverContent>
                </Command>
              </Popover>
            </div>

            {/* Most Watched and Favourites */}
            <div className="flex items-center space-x-4">
              {/* Desktop Navigation */}
              {!isMobile && (
                <>
                  <Link
                    href="/most-watched"
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    Most watched
                  </Link>
                  <DropdownMenu
                    open={isFavouritesOpen}
                    onOpenChange={setIsFavouritesOpen}
                  >
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        className="flex items-center space-x-2"
                      >
                        <span>Favourites</span>
                        <ChevronDown className="h-4 w-4" />
                        {favourites.length > 0 && (
                          <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground ">
                            {favourites.length}
                          </span>
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-80" align="end">
                      <DropdownMenuLabel>
                        Your Favourite Movies
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {favourites.length === 0 ? (
                        <div className="p-4 text-center text-muted-foreground">
                          No favourite movies yet
                        </div>
                      ) : (
                        <div className="max-h-64 overflow-y-auto">
                          {favourites.map((movie) => (
                            <DropdownMenuItem
                              key={movie.id}
                              className="flex items-center space-x-3 p-2 cursor-pointer group"
                              onSelect={() => {
                                router.push(`/movie/${movie.id}`);
                                setIsFavouritesOpen(false);
                              }}
                            >
                              {movie.poster_path ? (
                                <Image
                                  src={`https://image.tmdb.org/t/p/w92${
                                    movie.poster_path || ""
                                  }`}
                                  alt={movie.title || "Unknown"}
                                  width={48}
                                  height={64}
                                  className="w-12 h-16 object-cover rounded"
                                />
                              ) : (
                                <div className="w-12 h-16 bg-muted flex items-center justify-center rounded">
                                  <span className="text-xs text-muted-foreground">
                                    No Image
                                  </span>
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">
                                  {movie.title}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {movie.release_date
                                    ? new Date(movie.release_date).getFullYear()
                                    : "N/A"}
                                </p>
                              </div>
                              <FavouriteButton
                                movie={movie}
                                size="sm"
                                alwaysVisible={true}
                                className="h-8 w-8 opacity-70 group-hover:opacity-100 transition-opacity"
                                onClick={(e) => e.stopPropagation()}
                              />
                            </DropdownMenuItem>
                          ))}
                        </div>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}

              {/* Mobile Navigation */}
              {isMobile && (
                <Sheet
                  open={isMobileMenuOpen}
                  onOpenChange={setIsMobileMenuOpen}
                >
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center justify-center"
                    >
                      <Menu className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:w-96 p-0">
                    <div className="flex flex-col h-full">
                      {/* Header */}
                      <div className="flex items-center justify-between p-4 border-b">
                        <div>
                          <h2 className="text-lg font-semibold">Menu</h2>
                          <p className="text-sm text-muted-foreground">
                            Navigate your movies
                          </p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {/* Most Watched Section */}
                        <div className="space-y-3">
                          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                            Navigation
                          </h3>
                          <Link
                            href="/most-watched"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                          >
                            <div className="flex-1">
                              <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                                Most Watched
                              </div>
                              <div className="text-sm text-muted-foreground mt-1">
                                View your most watched movies
                              </div>
                            </div>
                            <ChevronDown className="h-4 w-4 text-muted-foreground rotate-[-90deg] group-hover:text-primary transition-colors" />
                          </Link>
                        </div>

                        {/* Favourites Section */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                              Favourites
                            </h3>
                            {favourites.length > 0 && (
                              <span className="px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full min-w-[20px] text-center">
                                {favourites.length}
                              </span>
                            )}
                          </div>

                          {favourites.length === 0 ? (
                            <div className="p-6 text-center border-2 border-dashed border-muted-foreground/25 rounded-lg">
                              <div className="text-muted-foreground mb-2">
                                ❤️
                              </div>
                              <p className="text-sm text-muted-foreground">
                                No favourite movies yet
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Start adding movies to your favourites
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                              {favourites.map((movie) => (
                                <div
                                  key={movie.id}
                                  className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors group"
                                  onClick={() => {
                                    router.push(`/movie/${movie.id}`);
                                    setIsMobileMenuOpen(false);
                                  }}
                                >
                                  {movie.poster_path ? (
                                    <Image
                                      src={`https://image.tmdb.org/t/p/w92${
                                        movie.poster_path || ""
                                      }`}
                                      alt={movie.title || "Unknown"}
                                      width={48}
                                      height={64}
                                      className="w-12 h-16 object-cover rounded-md shadow-sm"
                                    />
                                  ) : (
                                    <div className="w-12 h-16 bg-muted flex items-center justify-center rounded-md">
                                      <span className="text-xs text-muted-foreground">
                                        No Image
                                      </span>
                                    </div>
                                  )}
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm truncate text-foreground group-hover:text-primary transition-colors">
                                      {movie.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {movie.release_date
                                        ? new Date(
                                            movie.release_date
                                          ).getFullYear()
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <FavouriteButton
                                    movie={movie}
                                    size="sm"
                                    alwaysVisible={true}
                                    className="h-8 w-8 opacity-70 group-hover:opacity-100 transition-opacity"
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-4 border-t bg-muted/30">
                        <p className="text-xs text-muted-foreground text-center">
                          Tap outside or swipe to close
                        </p>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              )}
            </div>
          </div>
        </nav>
      </Container>
    </div>
  );
}

export default Navbar;

