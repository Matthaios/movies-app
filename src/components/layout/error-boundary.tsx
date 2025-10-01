"use client";

import React, { Component, ReactNode } from "react";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <section className="flex min-h-screen items-start bg-background py-16 md:items-center md:py-24">
          <div className="mx-auto max-w-4xl grow px-4 md:px-8">
            <div className="flex w-full max-w-3xl flex-col gap-8 md:gap-12">
              <div className="flex flex-col gap-4 md:gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                    <span className="text-sm font-semibold text-destructive">Error occurred</span>
                  </div>
                  <h1 className="text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl">
                    Something went wrong
                  </h1>
                </div>
                <p className="text-lg text-muted-foreground md:text-xl">
                  {this.state.error?.message || "An unexpected error occurred. Please try again or go back to the previous page."}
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
                  onClick={() => this.setState({ hasError: false })}
                  className="flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Try again
                </Button>
              </div>
            </div>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

