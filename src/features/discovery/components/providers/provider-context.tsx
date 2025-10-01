"use client";
import type { DiscoverMovieResponse, WatchProviderMovieList } from "../../types";
import { createContext, useState } from "react";

export const Context = createContext<{
  provider: number;
  initialProvider: number;
  providers: WatchProviderMovieList[];
  initialMovies: DiscoverMovieResponse | null;
  setProvider: (provider: number) => void;
}>({
  provider: 0,
  providers: [],
  initialProvider: 0,
  setProvider: () => {},
  initialMovies: null,
});

export const Provider = ({
  children,
  providers,
  initialMovies,
  initialProvider,
}: {
  children: React.ReactNode;
  initialProvider: number;
  initialMovies: DiscoverMovieResponse | null;
  providers: WatchProviderMovieList[];
}) => {
  const [provider, setProvider] = useState<number>(initialProvider);
  return (
    <Context.Provider
      value={{
        provider,
        setProvider,
        providers,
        initialProvider,
        initialMovies,
      }}
    >
      {children}
    </Context.Provider>
  );
};

