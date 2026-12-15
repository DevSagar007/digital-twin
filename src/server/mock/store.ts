import "server-only"

import type { Faults, User } from "@/lib/types"
import { devices } from "@/server/mock/seed/devices"
import { incidents } from "@/server/mock/seed/incidents"
import { testbeds } from "@/server/mock/seed/testbeds"
import { users } from "@/server/mock/seed/users"
import type { StoredDevice, StoredIncident, StoredTestbed } from "@/server/mock/types"

/**
 * In-memory stand-in for the real backend's database. It resets when the server
 * restarts and is not shared between instances. Only the files in server/data use it.
 */
type Store = {
  users: User[]
  testbeds: StoredTestbed[]
  devices: StoredDevice[]
  incidents: StoredIncident[]
  nextIncidentNumber: number
  /** Idempotency keys that were used before, with the incident each one created. */
  idempotency: Map<string, { payload: string; incidentId: string }>
  faults: Faults
}

function createStore(): Store {
  return {
    users,
    testbeds,
    devices,
    incidents,
    nextIncidentNumber: 1049,
    idempotency: new Map(),
    faults: { telemetry: "ok", incidentSubmit: "ok" },
  }
}

// Route handlers and pages can be bundled separately, so the store hangs off
// globalThis to make sure they all share one copy.
const holder = globalThis as typeof globalThis & { __twinStore?: Store }

export function getStore(): Store {
  return (holder.__twinStore ??= createStore())
}
