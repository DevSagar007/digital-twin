import Link from "next/link"

import { StatusBadge } from "@/components/shared/status-badge"
import { testbedStatus } from "@/lib/labels"
import type { Testbed } from "@/lib/types"
import { cn } from "@/lib/utils"

/** Testbed summary rows, shared by the dashboard and the listing page. */
export function TestbedRows({ testbeds, detailed = false }: { testbeds: Testbed[]; detailed?: boolean }) {
  return (
    <ul className="@container divide-y">
      {testbeds.map((testbed) => (
        <li
          key={testbed.id}
          className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 px-4 py-3.5 ring-inset hover:bg-accent has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring sm:px-5 @xl:grid-cols-[minmax(0,1fr)_8rem_auto] @xl:items-center @xl:gap-x-6"
        >
          <div className="flex min-w-0 flex-col gap-0.5">
            {/* The ::after layer makes the whole row clickable while keeping one real link. */}
            <Link href={`/testbeds/${testbed.id}`} className="w-fit font-medium outline-none after:absolute after:inset-0">
              {testbed.name}
            </Link>
            <p className="text-sm text-muted-foreground">{testbed.location}, {testbed.partner}</p>
            {detailed && testbed.description && <p className="mt-1 max-w-prose text-sm">{testbed.description}</p>}
          </div>
          <StatusBadge {...testbedStatus[testbed.status]} />
          <dl className="col-span-2 flex gap-6 text-sm @xl:col-span-1">
            <Figure label="Connected" className="@xl:w-24">
              {testbed.deviceCount ? `${testbed.connectedDeviceCount} of ${testbed.deviceCount}` : "No devices"}
            </Figure>
            <Figure label="Incidents" className="@xl:w-16">{testbed.openIncidentCount}</Figure>
          </dl>
        </li>
      ))}
    </ul>
  )
}

/** Label and value side by side in a narrow list, stacked as a column in a wide one. */
function Figure({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex gap-1.5 @xl:flex-col @xl:gap-0", className)}>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium tabular-nums">{children}</dd>
    </div>
  )
}
