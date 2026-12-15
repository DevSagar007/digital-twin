import "server-only"

import type { DeviceTelemetry } from "@/lib/types"
import type { MetricSpec, StoredDevice } from "@/server/mock/types"

const STEP_MS = 5_000
const POINTS = 60

/** Simulated signal. Deterministic per timestamp, so history never changes between polls. */
function sample(spec: MetricSpec, seed: number, at: number): number {
  const step = at / STEP_MS
  const wave = Math.sin(step / 11 + seed) * 0.6 + Math.sin(step / 3.7 + seed * 2) * 0.25
  const hash = Math.sin(step * 12.9898 + seed * 78.233) * 43758.5453
  const noise = (hash - Math.floor(hash) - 0.5) * 0.3
  return Math.round((spec.base + spec.swing * (wave + noise)) * 10) / 10
}

export function simulateTelemetry(device: StoredDevice, now: number): DeviceTelemetry {
  // An offline device keeps its last reading and its original timestamp.
  const end = device.lastSeenAt ? Date.parse(device.lastSeenAt) : now
  const latest = Math.floor(end / STEP_MS) * STEP_MS
  const deviceSeed = Number(device.id.replace(/\D/g, ""))

  return {
    deviceId: device.id,
    recordedAt: new Date(latest).toISOString(),
    readings: device.metrics.map((spec, index) => {
      const history = Array.from({ length: POINTS }, (_, i) => {
        const at = latest - (POINTS - 1 - i) * STEP_MS
        return { at, value: sample(spec, deviceSeed + index, at) }
      })
      return {
        metric: spec.metric, label: spec.label, unit: spec.unit, limit: spec.limit,
        value: history[history.length - 1].value,
        history,
      }
    }),
  }
}
