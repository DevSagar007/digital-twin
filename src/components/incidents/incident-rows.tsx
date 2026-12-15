"use client"

import { useState } from "react"

import { IncidentDialog } from "@/components/incidents/incident-dialog"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDateTime } from "@/lib/format"
import { category, incidentStatus, severity } from "@/lib/labels"
import type { Incident } from "@/lib/types"
import { cn } from "@/lib/utils"

/** Incident list used on three pages. Opening a row shows the details, plus the review form for administrators. */
export function IncidentRows({ incidents, compact = false, highlightId }: { incidents: Incident[]; compact?: boolean; highlightId?: string }) {
  const [openId, setOpenId] = useState<string | null>(null)
  // Looked up from the list on each render, so the dialog always shows current data.
  const openIncident = incidents.find((incident) => incident.id === openId)

  return (
    <>
      <ul className="@container divide-y">
        {incidents.map((incident) => (
          <li key={incident.id}>
            <button
              type="button"
              onClick={() => setOpenId(incident.id)}
              className={cn(
                "flex w-full flex-col gap-2.5 px-4 py-3.5 text-left outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-5",
                !compact && "@2xl:flex-row @2xl:items-center @2xl:gap-6",
                incident.id === highlightId && "bg-good-soft"
              )}
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium">{incident.title}</span>
                <span className="text-sm text-muted-foreground">
                  <span className="font-mono">{incident.id}</span>, {incident.testbedName}
                  {!compact && `, ${category[incident.category]}`}
                </span>
                {!compact && (
                  <span className="text-sm text-muted-foreground">
                    {incident.reportedBy.name}, {formatDateTime(incident.createdAt)}
                  </span>
                )}
              </span>
              <span className={cn("flex flex-wrap gap-2", !compact && "@2xl:grid @2xl:w-52 @2xl:grid-cols-2")}>
                <StatusBadge {...severity[incident.severity]} />
                <StatusBadge {...incidentStatus[incident.status]} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <IncidentDialog incident={openIncident} onClose={() => setOpenId(null)} />
    </>
  )
}
