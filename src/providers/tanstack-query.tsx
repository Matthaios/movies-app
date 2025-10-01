"use client";

// Since QueryClientProvider relies on useContext under the hood, we have to put 'use client' on top
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import {
  isServer,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: false,
        refetchOnWindowFocus: false
      },

    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    return createQueryClient();
  } else {

    if (!browserQueryClient) browserQueryClient = createQueryClient();
    return browserQueryClient;
  }
}

export default function TanstackProvider({ children }: { children: React.ReactNode }) {

  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}
      <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
  );
}
