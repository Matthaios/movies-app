"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import type { SearchMovieResponse } from "../types";

async function fetchSearchResults(query: string, page: number = 1): Promise<SearchMovieResponse> {
  const response = await apiClient<{ success: boolean; data: SearchMovieResponse }>(
    `/api/search?q=${encodeURIComponent(query)}&page=${page}`
  );
  return response.data;
}

export function useSearch(initialQuery?: string, initialPage?: number) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || initialQuery || "";
  const currentPage = parseInt(searchParams.get("page") || (initialPage || 1).toString(), 10);

  const queryResult = useQuery({
    queryKey: ["search", query, currentPage],
    queryFn: () => fetchSearchResults(query, currentPage),
    enabled: query.trim().length > 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`/search?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFocusSearchBar = () => {
    const searchInput = document.getElementById("navbar-search-input");
    if (searchInput) {
      searchInput.focus();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return {
    data: queryResult.data,
    isLoading: queryResult.isLoading,
    isError: queryResult.isError,
    error: queryResult.error,
    refetch: queryResult.refetch,
    query,
    currentPage,
    results: queryResult.data?.results || [],
    totalPages: queryResult.data?.total_pages || 0,
    totalResults: queryResult.data?.total_results || 0,
    handlePageChange,
    handleFocusSearchBar,
  };
}
