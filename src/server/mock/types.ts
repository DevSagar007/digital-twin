import type { Device, Incident, Testbed } from "@/lib/types"

/**
 * How the mock stores its data. This differs a little from what the API sends:
 * counts and names that can be looked up are not stored twice.
 */
export type StoredTestbed = Omit<Testbed, "deviceCount" | "connectedDeviceCount" | "openIncidentCount">

export type StoredIncident = Omit<Incident, "testbedName">

export type StoredDevice = Device & {
  metrics: MetricSpec[]
  /** Only for offline devices. */
  lastSeenAt?: string
}

/** Describes a simulated signal. See seed/metrics.ts. */
export type MetricSpec = {
  metric: string
  label: string
  unit: string
  base: number
  limit: number
  swing: number
}
