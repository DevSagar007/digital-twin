import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Providers } from "@/components/layout/providers"
import { Prefetched } from "@/components/shared/prefetch"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { healthQuery } from "@/lib/queries"
import { createQueryClient } from "@/lib/query-client"
import { getHealth, isFailureSimulatorEnabled } from "@/server/data/system"
import { requireUser } from "@/server/session"

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const user = await requireUser()

  // Prefetched here and not in a page, because the header (outside every page)
  // shows it too. Otherwise server and browser could render the header differently.
  const client = createQueryClient()
  client.setQueryData(healthQuery.queryKey, getHealth())

  return (
    <Providers key={user.id} user={user}>
      <Prefetched client={client}>
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar user={user} />
            <SidebarInset className="min-w-0">
              <AppHeader showFailureSimulator={isFailureSimulatorEnabled()} />
              <div className="mx-auto flex w-full max-w-413.25 flex-1 flex-col p-4 md:p-6 lg:p-8">{children}</div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      </Prefetched>
    </Providers>
  )
}
