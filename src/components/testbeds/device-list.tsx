import { StatusBadge } from "@/components/shared/status-badge"
import type { DeviceReadings } from "@/hooks/use-telemetry"
import { deviceStatus } from "@/lib/labels"
import type { Device } from "@/lib/types"
import { cn } from "@/lib/utils"

type Props = {
  devices: Device[]
  selectedId: string
  getReadings: (deviceId: string) => DeviceReadings | null
  onSelect: (deviceId: string) => void
}

export function DeviceList({ devices, selectedId, getReadings, onSelect }: Props) {
  return (
    <ul className="divide-y overflow-hidden rounded-lg border bg-card shadow-card">
      {devices.map((device) => (
        <li key={device.id}>
          <button
            type="button"
            aria-pressed={device.id === selectedId}
            onClick={() => onSelect(device.id)}
            className={cn(
              "flex w-full flex-col gap-1.5 border-l-3 border-transparent px-4 py-3 text-left outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              device.id === selectedId && "border-primary bg-accent"
            )}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-medium">{device.name}</span>
              <StatusBadge {...deviceStatus[device.status]} />
            </span>
            <span className="flex items-baseline justify-between gap-3 text-sm text-muted-foreground">
              <span>{device.type}</span>
              <MainValue readings={getReadings(device.id)} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

/** The first metric of a device. An old value is italic and says "was". */
function MainValue({ readings }: { readings: DeviceReadings | null }) {
  const main = readings?.readings[0]
  if (!readings || !main) return null
  return (
    <span className={cn("font-mono font-medium tabular-nums", readings.isLive ? "text-foreground" : "font-normal italic")}>
      {readings.isLive ? "" : "was "}{main.value.toFixed(1)} {main.unit}
    </span>
  )
}
