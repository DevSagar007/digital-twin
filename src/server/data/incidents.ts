import "server-only"

import type { CreateIncidentInput, Incident, ReviewIncidentInput, User } from "@/lib/types"
import { ApiError } from "@/server/api-error"
import { findTestbedFor, requirePermission } from "@/server/data/access"
import { listTestbeds } from "@/server/data/testbeds"
import { getStore } from "@/server/mock/store"
import type { StoredIncident } from "@/server/mock/types"

/** Engineers see incidents of their testbeds and the ones they reported. Newest first. */
export function listIncidents(user: User): Incident[] {
  const visibleIds = new Set(listTestbeds(user).map((testbed) => testbed.id))
  return getStore()
    .incidents.filter((incident) => visibleIds.has(incident.testbedId) || incident.reportedBy.id === user.id)
    .map(addTestbedName)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

type CreateResult = {
  incident: Incident
  /** True when this key was used before and the existing incident is returned. */
  replayed: boolean
}

/**
 * Creates an incident at most once per idempotency key.
 * Nothing here is async, so two simultaneous requests cannot both pass the
 * check. A real backend would use a unique database constraint on (user, key).
 */
export function createIncident(user: User, input: CreateIncidentInput, idempotencyKey: string): CreateResult {
  requirePermission(user, "incident:report")
  findTestbedFor(user, input.testbedId)

  const store = getStore()
  if (store.faults.incidentSubmit === "down") {
    throw new ApiError(503, "incidents_unavailable", "The incident service is not responding.")
  }

  const key = `${user.id}:${idempotencyKey}`
  const payload = JSON.stringify(input)

  const previous = store.idempotency.get(key)
  if (previous) {
    if (previous.payload !== payload) {
      const message = `An earlier version of this report was already saved as ${previous.incidentId}.`
      throw new ApiError(409, "already_submitted", message, { incidentId: previous.incidentId })
    }
    return { incident: addTestbedName(findIncident(previous.incidentId)), replayed: true }
  }

  const now = new Date().toISOString()
  const incident: StoredIncident = {
    ...input,
    id: `INC-${store.nextIncidentNumber++}`,
    status: "open",
    reviewNote: "",
    reportedBy: { id: user.id, name: user.name },
    createdAt: now,
    updatedAt: now,
  }
  store.incidents.push(incident)
  store.idempotency.set(key, { payload, incidentId: incident.id })

  // Demo: the incident is saved, but the browser never hears about it.
  if (store.faults.incidentSubmit === "lost-response") {
    throw new ApiError(504, "gateway_timeout", "The incident service took too long to answer.")
  }
  return { incident: addTestbedName(incident), replayed: false }
}

export function reviewIncident(user: User, id: string, input: ReviewIncidentInput): Incident {
  requirePermission(user, "incident:review")
  const incident = findIncident(id)
  Object.assign(incident, input, { updatedAt: new Date().toISOString() })
  return addTestbedName(incident)
}

function findIncident(id: string): StoredIncident {
  const incident = getStore().incidents.find((item) => item.id === id)
  if (!incident) throw new ApiError(404, "not_found", "This incident does not exist.")
  return incident
}

function addTestbedName(incident: StoredIncident): Incident {
  const testbed = getStore().testbeds.find((item) => item.id === incident.testbedId)
  return { ...incident, testbedName: testbed?.name ?? "Unknown testbed" }
}
