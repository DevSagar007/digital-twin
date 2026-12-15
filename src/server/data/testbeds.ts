import "server-only"

import type { SaveTestbedInput, Telemetry, Testbed, TestbedDetail, User } from "@/lib/types"
import { ApiError } from "@/server/api-error"
import { canSeeTestbed, findTestbedFor, requirePermission } from "@/server/data/access"
import { simulateTelemetry } from "@/server/mock/simulate-telemetry"
import { getStore } from "@/server/mock/store"
import type { StoredTestbed } from "@/server/mock/types"

export function listTestbeds(user: User): Testbed[] {
  return getStore().testbeds.filter((testbed) => canSeeTestbed(user, testbed)).map(addCounts)
}

export function getTestbed(user: User, id: string): TestbedDetail {
  const testbed = findTestbedFor(user, id)
  const devices = getStore()
    .devices.filter((device) => device.testbedId === id)
    // Pick fields one by one, so internal fields never reach the browser.
    .map(({ id, testbedId, name, type, status }) => ({ id, testbedId, name, type, status }))
  return { ...addCounts(testbed), devices }
}

export function getTelemetry(user: User, testbedId: string): Telemetry {
  findTestbedFor(user, testbedId)
  const { faults, devices } = getStore()
  if (faults.telemetry === "down") {
    throw new ApiError(503, "telemetry_unavailable", "The telemetry service is not responding.")
  }
  const now = Date.now()
  return {
    generatedAt: new Date(now).toISOString(),
    devices: devices
      .filter((device) => device.testbedId === testbedId)
      .map((device) => simulateTelemetry(device, now)),
  }
}

export function createTestbed(user: User, input: SaveTestbedInput): Testbed {
  requirePermission(user, "testbed:manage")
  checkEngineerIds(input.assignedEngineerIds)
  const testbed: StoredTestbed = {
    ...input,
    id: `tb-${crypto.randomUUID().slice(0, 8)}`,
    updatedAt: new Date().toISOString(),
  }
  getStore().testbeds.push(testbed)
  return addCounts(testbed)
}

export function updateTestbed(user: User, id: string, input: SaveTestbedInput): Testbed {
  requirePermission(user, "testbed:manage")
  const testbed = findTestbedFor(user, id)
  checkEngineerIds(input.assignedEngineerIds)
  Object.assign(testbed, input, { updatedAt: new Date().toISOString() })
  return addCounts(testbed)
}

function addCounts(testbed: StoredTestbed): Testbed {
  const { devices, incidents } = getStore()
  const ownDevices = devices.filter((device) => device.testbedId === testbed.id)
  const ownIncidents = incidents.filter((incident) => incident.testbedId === testbed.id)
  return {
    ...testbed,
    deviceCount: ownDevices.length,
    connectedDeviceCount: ownDevices.filter((device) => device.status !== "offline").length,
    openIncidentCount: ownIncidents.filter((incident) => incident.status !== "resolved").length,
  }
}

function checkEngineerIds(ids: string[]) {
  const engineers = getStore().users.filter((user) => user.role === "engineer")
  if (!ids.every((id) => engineers.some((engineer) => engineer.id === id))) {
    throw new ApiError(422, "validation_failed", "One of the assigned engineers does not exist.")
  }
}
