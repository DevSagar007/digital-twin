import Link from "next/link"

import { StatusBadge } from "@/components/shared/status-badge"
import { testbedStatus } from "@/lib/labels"
import type { Testbed } from "@/lib/types"

/** Testbed summary rows, shared by the dashboard and the listing page. */
export function TestbedRows({ testbeds, detailed = false }: { testbeds: Testbed[]; detailed?: boolean }) {
  return (
    <ul className="divide-y overflow-hidden rounded-lg border bg-card">
      {testbeds.map((testbed) => (
        <li
          key={testbed.id}
          className="relative flex flex-col gap-3 p-4 focus-within:bg-accent hover:bg-accent sm:flex-row sm:items-center sm:gap-6"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {/* The ::after layer makes the whole row clickable while keeping one real link. */}
              <Link href={`/testbeds/${testbed.id}`} className="font-medium outline-none after:absolute after:inset-0 focus-visible:underline">
                {testbed.name}
              </Link>
              <StatusBadge {...testbedStatus[testbed.status]} />
            </div>
            <p className="text-sm text-muted-foreground">{testbed.location}, {testbed.partner}</p>
            {detailed && testbed.description && <p className="max-w-prose text-sm">{testbed.description}</p>}
          </div>
          <dl className="flex shrink-0 gap-8 text-sm">
            <div className="w-24">
              <dt className="text-muted-foreground">Connected</dt>
              <dd className="font-medium tabular-nums">
                {testbed.deviceCount ? `${testbed.connectedDeviceCount} of ${testbed.deviceCount}` : "No devices"}
              </dd>
            </div>
            <div className="w-16">
              <dt className="text-muted-foreground">Incidents</dt>
              <dd className="font-medium tabular-nums">{testbed.openIncidentCount}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}
