"use client"

import { useQuery } from "@tanstack/react-query"

import { useNow } from "@/hooks/use-now"
import { getFreshness } from "@/lib/freshness"
import { telemetryQuery } from "@/lib/queries"
import type { DeviceTelemetry } from "@/lib/types"

/** The readings of one device, plus how old they are and whether they count as live. */
export type DeviceReadings = DeviceTelemetry & { ageMs: number; isLive: boolean }

/** Polls the telemetry of a testbed and decides for each device whether it is live. */
export function useTelemetry(testbedId: string) {
  const query = useQuery(telemetryQuery(testbedId))
  const now = useNow()
  const { data: telemetry, dataUpdatedAt, isError, errorUpdateCount } = query

  function getReadings(deviceId: string): DeviceReadings | null {
    const device = telemetry?.devices.find((item) => item.deviceId === deviceId)
    if (!telemetry || !device) return null
    const freshness = getFreshness({
      recordedAt: device.recordedAt,
      generatedAt: telemetry.generatedAt,
      receivedAt: dataUpdatedAt,
      now,
      refreshFailed: isError,
    })
    return { ...device, ...freshness }
  }

  return {
    query,
    getReadings,
    /** Time since the last successful answer. */
    lastAnswerAgeMs: now - dataUpdatedAt,
    /** Without data this stays true while the next poll runs, so the message does not flicker. */
    hasFailed: isError || (!telemetry && errorUpdateCount > 0),
  }
}
