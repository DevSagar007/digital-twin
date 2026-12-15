import type { Metadata } from "next"

import { Prefetched } from "@/components/shared/prefetch"
import { TestbedList } from "@/components/testbeds/testbed-list"
import { can } from "@/lib/permissions"
import { testbedsQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import { listTestbeds } from "@/server/data/testbeds"
import { listEngineers } from "@/server/data/users"
import { requireUser } from "@/server/session"

export const metadata: Metadata = { title: "Testbeds" }

export default async function TestbedsPage() {
  const user = await requireUser()
  const client = createQueryClient()
  client.setQueryData(testbedsQuery.queryKey, listTestbeds(user))

  return (
    <Prefetched client={client}>
      <TestbedList engineers={can(user, "testbed:manage") ? listEngineers(user) : []} />
    </Prefetched>
  )
}
