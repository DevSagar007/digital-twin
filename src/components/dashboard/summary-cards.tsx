import { CircleCheck, ClipboardList, Cpu, Network, TriangleAlert } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import type { Incident, Testbed } from "@/lib/types"
import { cn } from "@/lib/utils"

const sum = (items: Testbed[], key: "deviceCount" | "connectedDeviceCount") =>
  items.reduce((total, item) => total + item[key], 0)

export function SummaryCards({ testbeds, incidents }: { testbeds?: Testbed[]; incidents?: Incident[] }) {
  const active = incidents?.filter((incident) => incident.status !== "resolved")
  const urgent = active?.filter((i) => i.severity === "high" || i.severity === "critical").length

  const troubled = testbeds?.filter((t) => t.status === "degraded" || t.status === "offline").length

  const operational = testbeds?.filter((t) => t.status === "operational").length
  const devices = testbeds && sum(testbeds, "deviceCount")
  const connected = testbeds && sum(testbeds, "connectedDeviceCount")
  const offline = devices !== undefined && connected !== undefined ? devices - connected : undefined

  const figures = [
    { label: "Testbeds operational", icon: Network, value: operational, total: testbeds?.length, problems: troubled, note: "degraded or offline" },
    { label: "Devices connected", icon: Cpu, value: connected, total: devices, problems: offline, note: "offline" },
    { label: "Active incidents", icon: ClipboardList, value: active?.length, problems: urgent, note: "high or critical" },
  ]

  return (
    <dl className="grid gap-4 sm:grid-cols-3 sm:grid-rows-[auto_auto_auto] sm:gap-y-0 lg:gap-x-6">
      {figures.map((figure) => (
        // subgrid keeps the three numbers on one line, also when a label wraps on a tablet.
        <div key={figure.label} className="grid gap-1.5 rounded-lg border bg-card p-4 shadow-card sm:row-span-3 sm:grid-rows-subgrid lg:p-5">
          <dt className="flex items-start justify-between gap-2 text-sm font-medium text-muted-foreground">
            {figure.label}
            {/* No room for the icon in three narrow cards on a tablet. */}
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-primary sm:hidden lg:grid">
              <figure.icon className="size-4.5" aria-hidden="true" />
            </span>
          </dt>
          <dd className="text-3xl leading-9 font-semibold tracking-tight tabular-nums">
            {figure.value ?? <Skeleton className="h-9 w-24" />}
            {figure.total !== undefined && <span className="text-lg font-medium text-muted-foreground"> of {figure.total}</span>}
          </dd>
          <dd className="min-h-5">
            {figure.problems !== undefined && <ProblemCount count={figure.problems} note={figure.note} />}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Zero problems is calm, anything else gets an icon and a heavier text. */
function ProblemCount({ count, note }: { count: number; note: string }) {
  const Icon = count > 0 ? TriangleAlert : CircleCheck
  return (
    <span className={cn("flex items-start gap-1.5 text-sm", count > 0 ? "font-medium text-warning" : "text-muted-foreground")}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", count === 0 && "text-good")} aria-hidden="true" />
      {count} {note}
    </span>
  )
}
