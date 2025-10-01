import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import TanstackProvider from "@/providers/tanstack-query";
import Footer from "@/components/layout/footer";
import { Suspense } from "react";
import { ErrorBoundary } from "@/components/layout/error-boundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movie Discovery App",
  description:
    "Discover and explore your favorite movies with our comprehensive movie database",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  flex flex-col min-h-screen`}
      >
        <TanstackProvider>
          <ErrorBoundary>
            <Suspense fallback={<div className="h-16" />}>
              <Navbar />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
          </ErrorBoundary>
        </TanstackProvider>
      </body>
    </html>
  );
}

