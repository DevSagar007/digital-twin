import type { Metadata } from "next"

import { NewIncidentView } from "@/components/incidents/new-incident-view"
import { Prefetched } from "@/components/shared/prefetch"
import { testbedsQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import { listTestbeds } from "@/server/data/testbeds"
import { requireUser } from "@/server/session"

export const metadata: Metadata = { title: "Report incident" }

export default async function NewIncidentPage({ searchParams }: PageProps<"/incidents/new">) {
  const [{ testbed }, user] = await Promise.all([searchParams, requireUser()])
  const client = createQueryClient()
  client.setQueryData(testbedsQuery.queryKey, listTestbeds(user))

  return (
    <Prefetched client={client}>
      <NewIncidentView testbedId={typeof testbed === "string" ? testbed : undefined} />
    </Prefetched>
  )
}
