import { Panel } from "@/components/shared/panel"
import { LoadingRows } from "@/components/shared/query-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { ReadingChart } from "@/components/testbeds/reading-chart"
import type { DeviceReadings } from "@/hooks/use-telemetry"
import { formatAge, formatClock, formatDateTime } from "@/lib/format"
import type { Device } from "@/lib/types"

const ONE_HOUR_MS = 60 * 60_000

type Props = { device: Device; readings: DeviceReadings | null; hasFailed: boolean }

/** Name, age and charts of the selected device. */
export function DeviceDetail({ device, readings, hasFailed }: Props) {
  return (
    <Panel title={device.name} headingLevel={3} action={readings && <ReadingAge {...readings} />}>
      {readings ? (
        <div className="@container p-4 sm:p-5">
          <div className="grid gap-x-8 gap-y-7 @2xl:grid-cols-2">
            {readings.readings.map((reading) => (
              <ReadingChart key={reading.metric} reading={reading} isLive={readings.isLive} />
            ))}
          </div>
        </div>
      ) : hasFailed ? (
        <p className="p-4 text-sm text-muted-foreground sm:p-5">Readings will appear here when telemetry is back.</p>
      ) : (
        <LoadingRows label="Loading telemetry" />
      )}
    </Panel>
  )
}

function ReadingAge({ isLive, ageMs, recordedAt }: DeviceReadings) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {isLive ? (
        <StatusBadge tone="good" label="Live" />
      ) : (
        <StatusBadge tone="warning" label={`Not live, ${formatAge(ageMs)} old`} />
      )}
      <span className="text-muted-foreground">
        Measured {ageMs < ONE_HOUR_MS ? formatClock(recordedAt) : formatDateTime(recordedAt)}
      </span>
    </div>
  )
}
