"use client";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowLeft, Home, Search } from "lucide-react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const isNetworkError =
    error.message.includes("fetch") || error.message.includes("network");
  const isServerError =
    error.message.includes("500") || error.message.includes("server");

  const getErrorMessage = () => {
    if (isNetworkError) {
      return "We're having trouble connecting to our servers. Please check your internet connection and try again.";
    }
    if (isServerError) {
      return "Our servers are experiencing some issues. Please try again in a few moments.";
    }
    return (
      error.message ||
      "An unexpected error occurred while loading this movie. Please try again or go back to the previous page."
    );
  };

  return (
    <section className="flex min-h-screen items-start bg-background py-16 md:items-center md:py-24">
      <div className="mx-auto max-w-4xl grow px-4 md:px-8">
        <div className="flex w-full max-w-3xl flex-col gap-8 md:gap-12">
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                <span className="text-sm font-semibold text-destructive">
                  Error occurred
                </span>
              </div>
              <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl">
                Something went wrong
              </h1>
            </div>
            <p className="text-lg text-muted-foreground md:text-xl">
              {getErrorMessage()}
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.history.back()}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back
            </Button>
            <Button
              size="lg"
              onClick={reset}
              className="flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Try again
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="flex items-center gap-2"
            >
              <Link href="/search">
                <Search className="w-4 h-4" />
                Search movies
              </Link>
            </Button>
          </div>

          {/* Error Details (Development Only) */}
          {process.env.NODE_ENV === "development" && (
            <div className="bg-muted/50 rounded-lg p-4 text-left">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">
                    Error Details (Development)
                  </p>
                  <p className="text-sm text-muted-foreground font-mono">
                    {error.message}
                  </p>
                  {error.digest && (
                    <p className="text-xs text-muted-foreground font-mono mt-1">
                      Error ID: {error.digest}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
