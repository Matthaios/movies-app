"server-only";

import { env } from "../env";
import { TMDBApiError } from "../errors";

export const CACHE_DURATION = {
  HOURLY: 60 * 60,        // 1 hour
  DAILY: 24 * 60 * 60, // 24 hours
  WEEKLY: 7 * 24 * 60 * 60,   // 7 days
} as const;

/**
 * Core TMDB API client function
 * Handles authentication, error handling, and response parsing
 */
export async function tmdb<T>(
  endpoint: string,
  params?: T,
  options: RequestInit = { method: "GET" }
) {
  try {
    const response = await fetch(
      `${env.TMDB_API_URL}${endpoint}${
        params ? `?${new URLSearchParams(params).toString()}` : ""
      }`,
      {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.TMDB_READ_ACCESS_TOKEN}`,
          ...(options?.headers || {}),
        },
      }
    );

    if (!response.ok) {
      let detailedErrorMessage = `TMDB API Error: ${response.statusText}`;
      let statusCode = response.status;

      try {
        const errorBody = await response.json();
        if (errorBody && typeof errorBody === 'object') {
          // Use the status_message from the API response if available
          if (errorBody.status_message) {
            detailedErrorMessage = `TMDB API Error: ${errorBody.status_message}`;
          }
          // Include status_code if available
          if (errorBody.status_code) {
            detailedErrorMessage += ` (Code: ${errorBody.status_code})`;
            statusCode = errorBody.status_code;
          }
        }
      } catch (parseError) {
        // If we can't parse the response body, fall back to the original error message
        console.warn('Failed to parse error response body:', parseError);
      }

      // Log detailed error for debugging
      console.error('TMDB API Error Details:', {
        endpoint,
        status: response.status,
        statusText: response.statusText,
        detailedMessage: detailedErrorMessage,
        url: `${env.TMDB_API_URL}${endpoint}`
      });

      // Return generic error message to browser
      const genericErrorMessage = 'Unable to fetch movie data. Please try again later.';

      throw new TMDBApiError(
        genericErrorMessage,
        statusCode,
        endpoint
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof TMDBApiError) throw error;

    // Log detailed network error for debugging
    console.error('TMDB API Network Error:', {
      endpoint,
      error: error instanceof Error ? error.message : String(error),
      url: `${env.TMDB_API_URL}${endpoint}`
    });

    // Return generic error message to browser
    throw new TMDBApiError('Unable to connect to movie service. Please try again later.', undefined, endpoint);
  }
}

