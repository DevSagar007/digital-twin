"use client"

import Link from "next/link"

import { SystemStatus } from "@/components/dashboard/system-status"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { IncidentRows } from "@/components/incidents/incident-rows"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Panel } from "@/components/shared/panel"
import { QueryState } from "@/components/shared/query-state"
import { TestbedRows } from "@/components/testbeds/testbed-rows"
import { buttonVariants } from "@/components/ui/button"
import { useIncidents, useTestbeds } from "@/hooks/use-queries"
import { useCan } from "@/state/user-context"

const RECENT_COUNT = 4

/**
 * Every number here is derived from the same cached lists the other pages use,
 * so the dashboard cannot disagree with them. Each section loads and fails on
 * its own.
 */
export function DashboardView() {
  const testbeds = useTestbeds()
  const incidents = useIncidents()
  const seesAll = useCan("testbed:view-all")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description={seesAll ? "All testbeds on the platform." : "The testbeds assigned to you."}
        actions={<Link href="/incidents/new" className={buttonVariants()}>Report incident</Link>}
      />

      <SummaryCards testbeds={testbeds.data} incidents={incidents.data} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel title="Testbeds" action={<PanelLink href="/testbeds">View all testbeds</PanelLink>}>
          <QueryState query={testbeds} what="testbeds">
            {(data) =>
              data.length ? (
                <TestbedRows testbeds={data} />
              ) : (
                <EmptyState title="No testbeds yet">An administrator has to assign a testbed to you first.</EmptyState>
              )
            }
          </QueryState>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Recent incidents" action={<PanelLink href="/incidents">View all incidents</PanelLink>}>
            <QueryState query={incidents} what="incidents">
              {(data) =>
                data.length ? (
                  <IncidentRows incidents={data.slice(0, RECENT_COUNT)} compact />
                ) : (
                  <EmptyState title="No incidents">Reported incidents appear here.</EmptyState>
                )
              }
            </QueryState>
          </Panel>
          <SystemStatus />
        </div>
      </div>
    </div>
  )
}

function PanelLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-sm font-medium text-primary underline-offset-4 hover:underline">{children}</Link>
}
