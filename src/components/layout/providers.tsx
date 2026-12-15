"use client"

import { QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

import { createQueryClient } from "@/lib/query-client"
import type { User } from "@/lib/types"
import { DraftProvider } from "@/state/draft-context"
import { FiltersProvider } from "@/state/filters-context"
import { UserProvider } from "@/state/user-context"

/** Everything the signed-in pages share. Server data: TanStack Query. The rest: one context per topic. */
export function Providers({ user, children }: { user: User; children: React.ReactNode }) {
  // useState keeps one client for the whole visit and never shares it between users.
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider user={user}>
        <FiltersProvider>
          <DraftProvider userId={user.id}>{children}</DraftProvider>
        </FiltersProvider>
      </UserProvider>
    </QueryClientProvider>
  )
}
