"use client"

import { QueryState } from "@/components/shared/query-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { useHealth } from "@/hooks/use-queries"

export function SystemStatus() {
  const health = useHealth()
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold">System status</h2>
      <QueryState query={health} what="system status">
        {({ services }) => (
          <ul className="divide-y rounded-lg border bg-card text-sm">
            {services.map((service) => (
              <li key={service.id} className="flex items-center justify-between gap-4 px-4 py-3">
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
    </section>
  )
}
