"use client"

import { useRef, useState } from "react"

import { DeviceDetail } from "@/components/testbeds/device-detail"
import { DeviceList } from "@/components/testbeds/device-list"
import { TelemetryNotice } from "@/components/testbeds/telemetry-notice"
import { useTelemetry } from "@/hooks/use-telemetry"
import type { Device } from "@/lib/types"

/**
 * Devices with their readings. The device list comes from the testbed API and
 * the readings from the telemetry API, so the list keeps working when only
 * telemetry is down.
 */
export function TelemetryPanel({ testbedId, devices }: { testbedId: string; devices: Device[] }) {
  const { query, getReadings, lastAnswerAgeMs, hasFailed } = useTelemetry(testbedId)
  const [selectedId, setSelectedId] = useState(devices[0].id)
  const detailRef = useRef<HTMLDivElement>(null)

  const selected = devices.find((device) => device.id === selectedId) ?? devices[0]

  function selectDevice(id: string) {
    setSelectedId(id)
    // On small screens the readings sit below the list, so bring them into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block: "start" }))
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Devices and telemetry</h2>
        {query.isSuccess && <p className="text-sm text-muted-foreground">Updates every 5 seconds</p>}
      </div>

      {hasFailed && <TelemetryNotice query={query} lastAnswerAgeMs={lastAnswerAgeMs} />}

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <DeviceList devices={devices} selectedId={selected.id} getReadings={getReadings} onSelect={selectDevice} />
        <div ref={detailRef} className="scroll-mt-20">
          <DeviceDetail device={selected} readings={getReadings(selected.id)} hasFailed={hasFailed} />
        </div>
      </div>
    </section>
  )
}
