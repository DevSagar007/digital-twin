import type { Metadata } from "next"

import { IncidentsView } from "@/components/incidents/incidents-view"
import { Prefetched } from "@/components/shared/prefetch"
import { incidentsQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import { listIncidents } from "@/server/data/incidents"
import { requireUser } from "@/server/session"

export const metadata: Metadata = { title: "Incidents" }

export default async function IncidentsPage({ searchParams }: PageProps<"/incidents">) {
  const [{ created }, user] = await Promise.all([searchParams, requireUser()])
  const client = createQueryClient()
  client.setQueryData(incidentsQuery.queryKey, listIncidents(user))

  return (
    <Prefetched client={client}>
      <IncidentsView createdId={typeof created === "string" ? created : undefined} />
    </Prefetched>
  )
}
