import { FailureSimulator } from "@/components/layout/failure-simulator"
import { ServiceStatus } from "@/components/layout/service-status"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function AppHeader({ showFailureSimulator }: { showFailureSimulator: boolean }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b bg-card px-4 md:px-6 lg:px-8">
      <SidebarTrigger className="-ml-1.5" />
      <ServiceStatus />
      {showFailureSimulator && <FailureSimulator />}
    </header>
  )
}
