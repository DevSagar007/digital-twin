import { queryOptions } from "@tanstack/react-query"

import { TELEMETRY_POLL_MS } from "@/lib/freshness"
import { fetchIncidents } from "@/services/incidents"
import { fetchFaults, fetchHealth } from "@/services/system"
import { fetchTelemetry, fetchTestbed, fetchTestbeds } from "@/services/testbeds"

/**
 * One entry per piece of server data:
 *   queryKey         its name in the cache
 *   queryFn          how to fetch it
 *   refetchInterval  how often to fetch it again
 *
 * Pages use these to fill the cache on the server. Components do not use them
 * directly, they call the hooks in hooks/use-queries.ts.
 */
export const testbedsQuery = queryOptions({
  queryKey: ["testbeds"],
  queryFn: fetchTestbeds,
  refetchInterval: 30_000,
})

export const testbedQuery = (id: string) =>
  queryOptions({
    queryKey: ["testbeds", id],
    queryFn: () => fetchTestbed(id),
    refetchInterval: 30_000,
  })

export const incidentsQuery = queryOptions({
  queryKey: ["incidents"],
  queryFn: fetchIncidents,
  refetchInterval: 30_000,
})

export const healthQuery = queryOptions({
  queryKey: ["health"],
  queryFn: fetchHealth,
  refetchInterval: 10_000,
})

export const telemetryQuery = (testbedId: string) =>
  queryOptions({
    queryKey: ["telemetry", testbedId],
    queryFn: () => fetchTelemetry(testbedId),
    refetchInterval: TELEMETRY_POLL_MS,
    staleTime: 0,
    // The next poll is the retry, so a failure shows up at once.
    retry: false,
    // Keep the last readings for an hour, so they survive visiting other pages during an outage.
    gcTime: 60 * 60_000,
  })

export const faultsQuery = queryOptions({
  queryKey: ["demo-faults"],
  queryFn: fetchFaults,
})
