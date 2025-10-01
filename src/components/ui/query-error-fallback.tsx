"use client";

import { AlertTriangle, RefreshCw, HomeIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heading } from "@/components/elements/heading";
import Link from "next/link";

interface QueryErrorFallbackProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
  title?: string;
  showNavigation?: boolean;
}

export function QueryErrorFallback({
  message = "Something went wrong while loading the content. Please try again.",

  className,
  title = "Oops! Something went wrong",

}: QueryErrorFallbackProps) {
  return (
    <div
      className={`flex items-center justify-center px-4 py-8 ${className}`}
    >
      <div className="w-full max-w-2xl mx-auto text-center">
        {/* Error Display */}
        <div className="mb-8">
          <div className="mx-auto mb-4 w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <Heading as="h2" headingSize="h2" className="mb-4">
            {title}
          </Heading>
          <p className="text-lg text-muted-foreground mb-8">{message}</p>
        </div>

        {/* Help Text */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            If this problem persists, please try refreshing the page or contact
            support.
          </p>
        </div>
      </div>
    </div>
  );
}

