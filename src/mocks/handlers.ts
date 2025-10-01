import { http, HttpResponse } from "msw";

// TMDB API Mock Handlers for Testing
export const handlers = [
  // Genre/Movie/List endpoint
  http.get("*/genre/movie/list", () => {
    return HttpResponse.json({
      genres: [
        { id: 28, name: "Action" },
        { id: 12, name: "Adventure" },
        { id: 16, name: "Animation" },
      ],
    });
  }),

  // Discover/Movie endpoint
  http.get("*/discover/movie", ({ request }) => {
    const url = new URL(request.url);
    const withGenres = url.searchParams.get("with_genres");

    // Return empty results for non-existent genre ID (999999)
    if (withGenres === "999999") {
      return HttpResponse.json({
        page: 1,
        results: [],
        total_pages: 0,
        total_results: 0,
      });
    }

    return HttpResponse.json({
      page: 1,
      results: [
        {
          adult: false,
          backdrop_path: "/backdrop.jpg",
          genre_ids: [28, 12],
          id: 123,
          original_language: "en",
          original_title: "Test Movie",
          overview: "A test movie",
          popularity: 100.0,
          poster_path: "/poster.jpg",
          release_date: "2024-01-01",
          title: "Test Movie",
          video: false,
          vote_average: 8.0,
          vote_count: 1000,
        },
      ],
      total_pages: 1,
      total_results: 1,
    });
  }),

  // Watch/Providers/Movie endpoint
  http.get("*/watch/providers/movie", () => {
    return HttpResponse.json({
      results: [
        {
          display_priority: 1,
          logo_path: "/logo.jpg",
          provider_name: "Netflix",
          provider_id: 8,
        },
      ],
    });
  }),

  // Movie/{id} endpoint
  http.get("*/movie/:id", ({ params }) => {
    return HttpResponse.json({
      adult: false,
      backdrop_path: "/backdrop.jpg",
      belongs_to_collection: null,
      budget: 100000000,
      genres: [{ id: 28, name: "Action" }],
      homepage: "https://example.com",
      id: parseInt(params.id as string),
      imdb_id: "tt1234567",
      original_language: "en",
      original_title: "Test Movie",
      overview: "A test movie",
      popularity: 100.0,
      poster_path: "/poster.jpg",
      production_companies: [],
      production_countries: [],
      release_date: "2024-01-01",
      revenue: 200000000,
      runtime: 120,
      spoken_languages: [],
      status: "Released",
      tagline: "Test tagline",
      title: "Test Movie",
      video: false,
      vote_average: 8.0,
      vote_count: 1000,
    });
  }),

  // Movie/{id}/Credits endpoint
  http.get("*/movie/:id/credits", ({ params }) => {
    return HttpResponse.json({
      id: parseInt(params.id as string),
      cast: [
        {
          adult: false,
          gender: 2,
          id: 1,
          known_for_department: "Acting",
          name: "Test Actor",
          original_name: "Test Actor",
          popularity: 10.0,
          profile_path: "/profile.jpg",
          cast_id: 1,
          character: "Test Character",
          credit_id: "credit123",
          order: 0,
        },
      ],
      crew: [
        {
          adult: false,
          gender: 2,
          id: 2,
          known_for_department: "Directing",
          name: "Test Director",
          original_name: "Test Director",
          popularity: 5.0,
          profile_path: "/director.jpg",
          credit_id: "credit456",
          department: "Directing",
          job: "Director",
        },
      ],
    });
  }),

  // Search/Movie endpoint
  http.get("*/search/movie", () => {
    return HttpResponse.json({
      page: 1,
      results: [
        {
          adult: false,
          backdrop_path: "/backdrop.jpg",
          genre_ids: [28],
          id: 456,
          original_language: "en",
          original_title: "Searched Movie",
          overview: "A searched movie",
          popularity: 50.0,
          poster_path: "/poster.jpg",
          release_date: "2024-01-01",
          title: "Searched Movie",
          video: false,
          vote_average: 7.0,
          vote_count: 500,
        },
      ],
      total_pages: 1,
      total_results: 1,
    });
  }),

  // Movie/999999 endpoint for 404 testing
  http.get("*/movie/999999", () => {
    return new HttpResponse(null, { status: 404, statusText: "Not Found" });
  }),
];
