"use client"

import { Panel } from "@/components/shared/panel"
import { QueryState } from "@/components/shared/query-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { useHealth } from "@/hooks/use-queries"

export function SystemStatus() {
  const health = useHealth()
  return (
    <Panel title="System status">
      <QueryState query={health} what="system status">
        {({ services }) => (
          <ul className="divide-y text-sm">
            {services.map((service) => (
              <li key={service.id} className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
                <span>{service.name}</span>
                {service.status === "operational" ? (
                  <StatusBadge tone="good" label="Running" />
                ) : (
                  <StatusBadge tone="critical" label="Unavailable" />
                )}
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </Panel>
  )
}
