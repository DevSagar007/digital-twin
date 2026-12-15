"use client"

import { StatusBadge } from "@/components/shared/status-badge"
import { useHealth } from "@/hooks/use-queries"

/** Always visible, so an outage is noticed on every page. */
export function ServiceStatus() {
  const { data, isError } = useHealth()

  let badge: React.ReactNode = null
  if (isError) {
    badge = <StatusBadge tone="critical" label="No connection to server" />
  } else if (data) {
    const down = data.services.filter((service) => service.status === "unavailable")
    badge =
      down.length === 0 ? (
        <StatusBadge tone="good" label="All services running" />
      ) : (
        <StatusBadge
          tone="critical"
          label={down.length === 1 ? `${down[0].name} unavailable` : `${down.length} services unavailable`}
        />
      )
  }

  return <div role="status" className="min-w-0 flex-1">{badge}</div>
}
