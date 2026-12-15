import "server-only"

import type { Faults, Health } from "@/lib/types"
import { getStore } from "@/server/mock/store"

export function getHealth(): Health {
  const { faults } = getStore()
  return {
    services: [
      { id: "testbeds", name: "Testbeds and devices", status: "operational" },
      { id: "telemetry", name: "Telemetry", status: faults.telemetry === "ok" ? "operational" : "unavailable" },
      { id: "incidents", name: "Incident reporting", status: faults.incidentSubmit === "ok" ? "operational" : "unavailable" },
    ],
  }
}

/** The failure simulator is for demos. DEMO_CONTROLS=off removes it. */
export function isFailureSimulatorEnabled(): boolean {
  return process.env.DEMO_CONTROLS !== "off"
}

export function getFaults(): Faults {
  return getStore().faults
}

export function setFaults(faults: Faults): Faults {
  getStore().faults = faults
  return faults
}
