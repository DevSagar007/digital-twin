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
    <div className="flex flex-col gap-5 rounded-lg border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">{device.name}</h3>
        {readings && <ReadingAge {...readings} />}
      </div>

      {readings ? (
        <div className="grid gap-6 xl:grid-cols-2">
          {readings.readings.map((reading) => (
            <ReadingChart key={reading.metric} reading={reading} isLive={readings.isLive} />
          ))}
        </div>
      ) : hasFailed ? (
        <p className="text-sm text-muted-foreground">Readings will appear here when telemetry is back.</p>
      ) : (
        <LoadingRows label="Loading telemetry" />
      )}
    </div>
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
