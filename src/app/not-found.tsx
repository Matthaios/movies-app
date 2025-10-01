"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading } from "@/components/elements/heading";
import { HomeIcon, SearchIcon, FilmIcon, ArrowLeftIcon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl mx-auto text-center">
        {/* 404 Error Display */}
        <div className="mb-8">
          <div className="text-8xl font-bold text-muted-foreground/20 mb-4">
            404
          </div>
          <Heading as="h1" headingSize="h1" className="mb-4">
            Oops! Page Not Found
          </Heading>
          <p className="text-lg text-muted-foreground mb-8">
            The movie you&apos;re looking for seems to have left the theater.
            Don&apos;t worry, there are plenty of other great films to discover!
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mx-auto mb-2 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <HomeIcon className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Go Home</CardTitle>
              <CardDescription>
                Return to our homepage and discover the latest movies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/">
                  <HomeIcon className="w-4 h-4 mr-2" />
                  Home
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mx-auto mb-2 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <SearchIcon className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Search Movies</CardTitle>
              <CardDescription>
                Find the perfect movie with our search feature
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link href="/search">
                  <SearchIcon className="w-4 h-4 mr-2" />
                  Search
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Navigation Options */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button asChild variant="ghost" size="sm">
              <Link href="/most-watched">
                <FilmIcon className="w-4 h-4 mr-2" />
                Most Watched
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/">
                <FilmIcon className="w-4 h-4 mr-2" />
                Latest Movies
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/">
                <FilmIcon className="w-4 h-4 mr-2" />
                By Genre
              </Link>
            </Button>
          </div>

          {/* Back Button */}
          <div className="pt-4">
            <Button
              asChild
              variant="outline"
              size="sm"
              onClick={() => window.history.back()}
            >
              <Link href="#" onClick={(e) => { e.preventDefault(); window.history.back(); }}>
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Go Back
              </Link>
            </Button>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            If you believe this is an error, please check the URL or try refreshing the page.
          </p>
        </div>
      </div>
    </div>
  );
}