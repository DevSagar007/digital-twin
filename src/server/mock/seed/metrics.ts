import "server-only"

import type { MetricSpec } from "@/server/mock/types"

/**
 * What a device can measure.
 *   base   the normal value
 *   limit  the red line in the chart
 *   swing  how far the simulated value moves up and down
 */
export function temperature(base: number, limit: number, swing = 2): MetricSpec {
  return { metric: "temperature", label: "Temperature", unit: "°C", base, limit, swing }
}

export function vibration(base: number, limit: number): MetricSpec {
  return { metric: "vibration", label: "Vibration", unit: "mm/s", base, limit, swing: base * 0.15 }
}

export function power(base: number, limit: number): MetricSpec {
  return { metric: "power", label: "Power draw", unit: "kW", base, limit, swing: base * 0.12 }
}

export function humidity(base: number, limit: number): MetricSpec {
  return { metric: "humidity", label: "Humidity", unit: "%", base, limit, swing: 3 }
}

export function pressure(base: number, limit: number): MetricSpec {
  return { metric: "pressure", label: "Pressure", unit: "bar", base, limit, swing: base * 0.06 }
}
