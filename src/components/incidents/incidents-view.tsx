"use client"

import Link from "next/link"

import { IncidentRows } from "@/components/incidents/incident-rows"
import { EmptyState } from "@/components/shared/empty-state"
import { FilterSelect } from "@/components/shared/filter-select"
import { Notice } from "@/components/shared/notice"
import { PageHeader } from "@/components/shared/page-header"
import { Panel } from "@/components/shared/panel"
import { QueryState } from "@/components/shared/query-state"
import { SearchInput } from "@/components/shared/search-input"
import { Button, buttonVariants } from "@/components/ui/button"
import { useIncidents } from "@/hooks/use-queries"
import { useCan } from "@/state/user-context"
import { filterIncidents } from "@/lib/filters"
import { incidentStatus, severity } from "@/lib/labels"
import { INCIDENT_STATUSES, SEVERITIES } from "@/lib/types"
import { useFilters, useFiltersDispatch } from "@/state/filters-context"

export function IncidentsView({ createdId }: { createdId?: string }) {
  const incidents = useIncidents()
  const filters = useFilters().incidents
  const dispatch = useFiltersDispatch()
  const canReview = useCan("incident:review")
  // The id comes from the URL, so only confirm it when the incident really exists.
  const created = incidents.data?.find((incident) => incident.id === createdId)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Incidents"
        description={canReview ? "Open an incident to read and review it." : "Incidents for your testbeds and those you reported."}
        actions={<Link href="/incidents/new" className={buttonVariants()}>Report incident</Link>}
      />

      {created && (
        <Notice tone="success" title={`${created.id} was reported`}>
          <p>&ldquo;{created.title}&rdquo; is now visible to administrators for review.</p>
        </Notice>
      )}

      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        <SearchInput
          label="Search title, number or testbed"
          value={filters.search}
          onChange={(search) => dispatch({ type: "incidentFiltersChanged", change: { search } })}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          options={INCIDENT_STATUSES.map((value) => ({ value, label: incidentStatus[value].label }))}
          onChange={(status) => dispatch({ type: "incidentFiltersChanged", change: { status } })}
        />
        <FilterSelect
          label="Severity"
          value={filters.severity}
          options={SEVERITIES.map((value) => ({ value, label: severity[value].label }))}
          onChange={(value) => dispatch({ type: "incidentFiltersChanged", change: { severity: value } })}
        />
      </div>

      <QueryState query={incidents} what="incidents">
        {(data) => {
          if (data.length === 0) return <EmptyState title="No incidents">Reported incidents appear here.</EmptyState>
          const visible = filterIncidents(data, filters)
          if (visible.length === 0) {
            return (
              <EmptyState
                title="No incidents match"
                action={<Button variant="outline" onClick={() => dispatch({ type: "incidentFiltersCleared" })}>Clear filters</Button>}
              >
                Try another search word, status or severity.
              </EmptyState>
            )
          }
          return (
            <div className="flex flex-col gap-3">
              <p aria-live="polite" className="text-sm text-muted-foreground">Showing {visible.length} of {data.length}</p>
              <Panel>
                <IncidentRows incidents={visible} highlightId={created?.id} />
              </Panel>
            </div>
          )
        }}
      </QueryState>
    </div>
  )
}
