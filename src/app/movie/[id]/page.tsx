import React from "react";
import { getMovie, getMovieCredits, CastSection } from "@/features/movies";
import { FavouriteButton } from "@/features/favourites";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Globe, AlertCircle, Search, Home, Film } from "lucide-react";
import { MovieImage } from "@/components/images/Image";
import { Container } from "@/components/elements/container";
import { Heading } from "@/components/elements/heading";
import { Text } from "@/components/elements/text";
import { Section } from "@/components/elements/section";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function MovieDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [movie, credits] = await Promise.all([
    getMovie(id),
    getMovieCredits(id),
  ]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <Container className="py-16">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <div className="mb-8">
              <BackButton />
            </div>

            {/* Main 404 Content */}
            <div className="text-center space-y-8">
              {/* Large 404 with Icon */}
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-4">
                  <Film className="h-16 w-16 text-slate-400 dark:text-slate-500" />
                  <div className="text-8xl font-bold text-slate-300 dark:text-slate-600">
                    404
                  </div>
                </div>
                <Heading headingSize="h1" as="h1" className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                  Movie Not Found
                </Heading>
                <Text textSize="large" className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                  The movie you&apos;re looking for doesn&apos;t exist or may have been removed.
                  The ID &quot;{id}&quot; could not be found in our database.
                </Text>
              </div>

              {/* Action Cards */}
              <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {/* Search Movies Card */}
                <Card className="hover:shadow-lg transition-shadow duration-200 border-slate-200 dark:border-slate-700">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                      <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-xl">Search Movies</CardTitle>
                    <CardDescription>
                      Find the movie you&apos;re looking for using our search feature
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button
                      className="w-full"
                      onClick={() => window.location.href = '/search'}
                    >
                      <Search className="h-4 w-4 mr-2" />
                      Search Movies
                    </Button>
                  </CardContent>
                </Card>

                {/* Browse Movies Card */}
                <Card className="hover:shadow-lg transition-shadow duration-200 border-slate-200 dark:border-slate-700">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                      <Home className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-xl">Browse Movies</CardTitle>
                    <CardDescription>
                      Discover popular movies and trending releases
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => window.location.href = '/'}
                    >
                      <Home className="h-4 w-4 mr-2" />
                      Go Home
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Help */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 max-w-2xl mx-auto">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <Text textSize="small" className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      Need Help?
                    </Text>
                    <Text textSize="small" className="text-slate-600 dark:text-slate-400">
                      If you believe this is an error, try refreshing the page or check if the movie ID is correct.
                      You can also browse our collection of movies by genre or search for similar titles.
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div>
      {/* Main Content */}
      <Section size="sm" className="relative isolate">
        <Container className="relative z-10">
          <BackButton className="mb-4" />
        </Container>
        {movie.backdrop_path && (
          <>
            <div className="absolute  inset-0 z-0">
              <MovieImage
                type="backdrop"
                src={movie.backdrop_path || ""}
                tmdbSize={"original"}
                className="object-cover"
                fill={true}
                alt={movie.title || ""}
              />
            </div>
          </>
        )}
        <div className="bg-white/70 absolute inset-0 z-1 backdrop-blur-xs  "></div>
        <Container className="relative z-10">
          <div className="flex flex-col lg:flex-row gap-8 ">
            {/* Poster */}
            <div className="flex-shrink-0 mx-auto lg:mx-0 relative">
              <div className="md:w-64 md:h-96 w-40 h-60    overflow-hidden   ">
                {movie.poster_path ? (
                  <MovieImage
                    type="poster"
                    src={movie.poster_path || ""}
                    tmdbSize={"original"}
                    alt={movie.title || ""}
                    width={256}
                    height={384}
                    className="w-full h-full object-cover  "
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="">No Image</span>
                  </div>
                )}
              </div>
              <FavouriteButton
                movie={{
                  id: movie.id,
                  title: movie.title || "",
                  overview: movie.overview || "",
                  poster_path: movie.poster_path,
                  release_date: movie.release_date || "",
                }}
                size="lg"
                alwaysVisible={true}
                className="absolute -top-2 right-2 z-10"
              />
            </div>

            {/* Movie Details */}
            <div className={"flex-1 space-y-6  "}>
              {/* Title and Basic Info */}
              <div>
                <Heading headingSize="h1" as="h1">
                  {movie.title}
                </Heading>
                {movie.tagline && (
                  <Text textSize="large" className="mb-4 italic">
                    &ldquo;{movie.tagline}&rdquo;
                  </Text>
                )}

                {/* Score and Stats */}
                <div className="flex flex-wrap items-center gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg font-semibold">
                      {movie?.vote_average?.toFixed(1)}
                    </span>
                    <span className="text-sm  ">
                      ({movie?.vote_count?.toLocaleString()})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 ">
                    <Clock className="w-4 h-4" />
                    <span>{formatRuntime(movie.runtime)}</span>
                  </div>
                  <div className="flex items-center gap-2 ">
                    <Globe className="w-4 h-4" />
                    <span>
                      {movie.production_countries?.[0]?.name || "Unknown"}
                    </span>
                  </div>
                  <div className="">
                    {new Date(movie.release_date || "").getFullYear()}
                  </div>
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {movie.genres?.map((genre) => (
                    <Badge
                      key={genre.id}
                      variant="outline"
                      className="text-sm px-3 py-1"
                    >
                      {genre.name}
                    </Badge>
                  ))}
                </div>

                {/* Description */}
                <div className="mb-8">
                  <Heading headingSize="h3" as="h3">
                    Description
                  </Heading>
                  <Text textSize="regular" leading="relaxed" className="max-w-3xl">
                    {movie.overview}
                  </Text>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <CastSection cast={credits?.cast || []} />
    </div>
  );
}

