import type { Device, Incident, Role, Testbed } from "@/lib/types"

export type Tone = "good" | "warning" | "serious" | "critical" | "info" | "neutral"

type Labels<K extends string> = Record<K, { label: string; tone: Tone }>

export const testbedStatus: Labels<Testbed["status"]> = {
  operational: { label: "Operational", tone: "good" },
  degraded: { label: "Degraded", tone: "warning" },
  maintenance: { label: "Maintenance", tone: "info" },
  offline: { label: "Offline", tone: "critical" },
}

export const deviceStatus: Labels<Device["status"]> = {
  online: { label: "Online", tone: "good" },
  warning: { label: "Warning", tone: "warning" },
  offline: { label: "Offline", tone: "critical" },
}

export const incidentStatus: Labels<Incident["status"]> = {
  open: { label: "Open", tone: "info" },
  in_review: { label: "In review", tone: "neutral" },
  resolved: { label: "Resolved", tone: "good" },
}

export const severity: Labels<Incident["severity"]> = {
  low: { label: "Low", tone: "neutral" },
  medium: { label: "Medium", tone: "warning" },
  high: { label: "High", tone: "serious" },
  critical: { label: "Critical", tone: "critical" },
}

export const severityHelp: Record<Incident["severity"], string> = {
  low: "Low: no effect on the test work",
  medium: "Medium: work continues with a workaround",
  high: "High: a device or test is blocked",
  critical: "Critical: safety risk or testbed down",
}

export const category: Record<Incident["category"], string> = {
  hardware: "Hardware",
  connectivity: "Connectivity",
  sensor: "Sensor data",
  software: "Software",
  safety: "Safety",
}

export const roleLabel: Record<Role, string> = {
  engineer: "Engineer",
  administrator: "Administrator",
}
