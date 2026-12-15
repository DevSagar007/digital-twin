import type { Metadata } from "next"

import { DashboardView } from "@/components/dashboard/dashboard-view"
import { Prefetched } from "@/components/shared/prefetch"
import { incidentsQuery, testbedsQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import { listIncidents } from "@/server/data/incidents"
import { listTestbeds } from "@/server/data/testbeds"
import { requireUser } from "@/server/session"

export const metadata: Metadata = { title: "Dashboard" }

export default async function DashboardPage() {
  const user = await requireUser()
  const client = createQueryClient()
  client.setQueryData(testbedsQuery.queryKey, listTestbeds(user))
  client.setQueryData(incidentsQuery.queryKey, listIncidents(user))

  return (
    <Prefetched client={client}>
      <DashboardView />
    </Prefetched>
  )
}
