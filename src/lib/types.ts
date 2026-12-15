/**
 * All data in the application. These types describe what the API sends and
 * receives. The rules for user input are in lib/validation.ts.
 */

// The lists are real values and not only types, so forms can show them as options.
export const TESTBED_STATUSES = ["operational", "degraded", "maintenance", "offline"] as const
export const INCIDENT_CATEGORIES = ["hardware", "connectivity", "sensor", "software", "safety"] as const
export const SEVERITIES = ["low", "medium", "high", "critical"] as const
export const INCIDENT_STATUSES = ["open", "in_review", "resolved"] as const

export type Role = "engineer" | "administrator"

export type User = {
  id: string
  name: string
  email: string
  role: Role
}

export type Testbed = {
  id: string
  name: string
  location: string
  partner: string
  description: string
  status: (typeof TESTBED_STATUSES)[number]
  assignedEngineerIds: string[]
  deviceCount: number
  connectedDeviceCount: number
  openIncidentCount: number
  updatedAt: string
}

export type Device = {
  id: string
  testbedId: string
  name: string
  type: string
  status: "online" | "warning" | "offline"
}

export type TestbedDetail = Testbed & { devices: Device[] }

export type Reading = {
  metric: string
  label: string
  unit: string
  value: number
  limit: number
  history: { at: number; value: number }[]
}

export type DeviceTelemetry = {
  deviceId: string
  /** When the device itself took the latest reading. */
  recordedAt: string
  readings: Reading[]
}

export type Telemetry = {
  /** Server clock when the response was built. */
  generatedAt: string
  devices: DeviceTelemetry[]
}

export type Incident = {
  id: string
  title: string
  description: string
  category: (typeof INCIDENT_CATEGORIES)[number]
  severity: (typeof SEVERITIES)[number]
  status: (typeof INCIDENT_STATUSES)[number]
  testbedId: string
  testbedName: string
  reportedBy: { id: string; name: string }
  reviewNote: string
  createdAt: string
  updatedAt: string
}

export type Health = {
  services: { id: string; name: string; status: "operational" | "unavailable" }[]
}

// What the user sends

export type CreateIncidentInput = Pick<Incident, "testbedId" | "title" | "description" | "category" | "severity">

/** The same fields while the user is still typing. Selects start empty, so every value is just text. */
export type IncidentFormValues = Record<keyof CreateIncidentInput, string>

export type ReviewIncidentInput = Pick<Incident, "status" | "reviewNote">

export type SaveTestbedInput = Pick<
  Testbed,
  "name" | "location" | "partner" | "description" | "status" | "assignedEngineerIds"
>

export type LoginInput = { userId: string }

/** Settings of the failure simulator. */
export type Faults = {
  telemetry: "ok" | "down"
  /** "lost-response": the incident is saved, but the reply never arrives. */
  incidentSubmit: "ok" | "down" | "lost-response"
}
