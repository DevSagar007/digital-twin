import { QueryClient } from "@tanstack/react-query"

import { RequestError } from "@/services/api-client"

/** The cache for all server data, with the default rules for every query. */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 15_000,
        // Retrying a 403 or 404 gives the same answer, so only retry temporary failures.
        retry: (count, error) => count < 2 && error instanceof RequestError && error.isTemporary,
      },
    },
  })
}
