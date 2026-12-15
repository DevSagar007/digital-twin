"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"

import { IncidentRows } from "@/components/incidents/incident-rows"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { QueryState } from "@/components/shared/query-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { TelemetryPanel } from "@/components/testbeds/telemetry-panel"
import { TestbedFormDialog } from "@/components/testbeds/testbed-form-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { useIncidents, useTestbed } from "@/hooks/use-queries"
import { useCan } from "@/state/user-context"
import { testbedStatus } from "@/lib/labels"
import type { User } from "@/lib/types"

export function TestbedDetailView({ id, engineers }: { id: string; engineers: User[] }) {
  const testbed = useTestbed(id)
  const incidents = useIncidents()
  const canManage = useCan("testbed:manage")

  return (
    <div className="flex flex-col gap-6">
      <Link href="/testbeds" className="flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All testbeds
      </Link>

      <QueryState query={testbed} what="this testbed">
        {(data) => (
          <div className="flex flex-col gap-8">
            <PageHeader
              title={
                <span className="flex flex-wrap items-center gap-3">
                  {data.name}
                  <StatusBadge {...testbedStatus[data.status]} />
                </span>
              }
              description={`${data.location}, ${data.partner}. ${data.description}`}
              actions={
                <>
                  {canManage && (
                    <TestbedFormDialog engineers={engineers} testbed={data} trigger={<Button variant="outline" />} triggerLabel="Edit testbed" />
                  )}
                  <Link href={`/incidents/new?testbed=${data.id}`} className={buttonVariants()}>Report incident</Link>
                </>
              }
            />
            {data.devices.length ? (
              <TelemetryPanel testbedId={id} devices={data.devices} />
            ) : (
              <EmptyState title="No devices connected">Devices appear here after they are registered for this testbed.</EmptyState>
            )}
          </div>
        )}
      </QueryState>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-semibold">Incidents for this testbed</h2>
        <QueryState query={incidents} what="incidents">
          {(data) => {
            const own = data.filter((incident) => incident.testbedId === id)
            return own.length ? (
              <IncidentRows incidents={own} />
            ) : (
              <EmptyState title="No incidents">Nothing has been reported for this testbed.</EmptyState>
            )
          }}
        </QueryState>
      </section>
    </div>
  )
}
