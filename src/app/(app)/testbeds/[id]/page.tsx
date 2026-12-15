import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { EmptyState } from "@/components/shared/empty-state"
import { Prefetched } from "@/components/shared/prefetch"
import { TestbedDetailView } from "@/components/testbeds/testbed-detail-view"
import { buttonVariants } from "@/components/ui/button"
import { can } from "@/lib/permissions"
import { incidentsQuery, testbedQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import type { TestbedDetail } from "@/lib/types"
import { ApiError } from "@/server/api-error"
import { listIncidents } from "@/server/data/incidents"
import { getTestbed } from "@/server/data/testbeds"
import { listEngineers } from "@/server/data/users"
import { requireUser } from "@/server/session"

export const metadata: Metadata = { title: "Testbed" }

export default async function TestbedPage({ params }: PageProps<"/testbeds/[id]">) {
  const [{ id }, user] = await Promise.all([params, requireUser()])

  let testbed: TestbedDetail
  try {
    testbed = getTestbed(user, id)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound()
    if (error instanceof ApiError && error.status === 403) return <NotAssigned />
    throw error
  }

  const client = createQueryClient()
  client.setQueryData(testbedQuery(id).queryKey, testbed)
  client.setQueryData(incidentsQuery.queryKey, listIncidents(user))

  return (
    <Prefetched client={client}>
      <TestbedDetailView id={id} engineers={can(user, "testbed:manage") ? listEngineers(user) : []} />
    </Prefetched>
  )
}

function NotAssigned() {
  return (
    <EmptyState
      title="This testbed is not assigned to you"
      action={<Link href="/testbeds" className={buttonVariants()}>View your testbeds</Link>}
    >
      Ask an administrator to assign you if you need access.
    </EmptyState>
  )
}
