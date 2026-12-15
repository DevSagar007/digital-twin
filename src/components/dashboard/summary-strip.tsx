import { Skeleton } from "@/components/ui/skeleton"
import type { Incident, Testbed } from "@/lib/types"

const sum = (items: Testbed[], key: "deviceCount" | "connectedDeviceCount") =>
  items.reduce((total, item) => total + item[key], 0)

export function SummaryStrip({ testbeds, incidents }: { testbeds?: Testbed[]; incidents?: Incident[] }) {
  const active = incidents?.filter((incident) => incident.status !== "resolved")
  const urgent = active?.filter((i) => i.severity === "high" || i.severity === "critical").length

  const troubled = testbeds?.filter((t) => t.status === "degraded" || t.status === "offline").length

  const figures = [
    {
      label: "Testbeds operational",
      value: testbeds && `${testbeds.filter((t) => t.status === "operational").length} of ${testbeds.length}`,
      note: testbeds && `${troubled} degraded or offline`,
    },
    {
      label: "Devices connected",
      value: testbeds && `${sum(testbeds, "connectedDeviceCount")} of ${sum(testbeds, "deviceCount")}`,
      note: testbeds && `${sum(testbeds, "deviceCount") - sum(testbeds, "connectedDeviceCount")} offline`,
    },
    {
      label: "Active incidents",
      value: active && String(active.length),
      note: active && `${urgent} high or critical`,
    },
  ]

  return (
    <dl className="grid divide-y overflow-hidden rounded-lg border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {figures.map((figure) => (
        <div key={figure.label} className="flex flex-col gap-1 p-4 sm:p-5">
          <dt className="text-sm text-muted-foreground">{figure.label}</dt>
          <dd className="text-3xl font-semibold tracking-tight tabular-nums">
            {figure.value ?? <Skeleton className="h-9 w-24" />}
          </dd>
          <dd className="min-h-5 text-sm text-muted-foreground">{figure.note}</dd>
        </div>
      ))}
    </dl>
  )
}
