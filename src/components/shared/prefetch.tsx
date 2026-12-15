import { dehydrate, HydrationBoundary, type QueryClient } from "@tanstack/react-query"

/** Hands data loaded by a Server Component to TanStack Query in the browser. */
export function Prefetched({ client, children }: { client: QueryClient; children: React.ReactNode }) {
  return <HydrationBoundary state={dehydrate(client)}>{children}</HydrationBoundary>
}
