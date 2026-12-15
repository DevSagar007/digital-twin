"use client"

import Link from "next/link"

import { SystemStatus } from "@/components/dashboard/system-status"
import { SummaryStrip } from "@/components/dashboard/summary-strip"
import { IncidentRows } from "@/components/incidents/incident-rows"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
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

      <SummaryStrip testbeds={testbeds.data} incidents={incidents.data} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Section title="Testbeds" href="/testbeds" linkLabel="View all testbeds">
          <QueryState query={testbeds} what="testbeds">
            {(data) =>
              data.length ? (
                <TestbedRows testbeds={data} />
              ) : (
                <EmptyState title="No testbeds yet">An administrator has to assign a testbed to you first.</EmptyState>
              )
            }
          </QueryState>
        </Section>

        <div className="flex flex-col gap-6">
          <Section title="Recent incidents" href="/incidents" linkLabel="View all incidents">
            <QueryState query={incidents} what="incidents">
              {(data) =>
                data.length ? (
                  <IncidentRows incidents={data.slice(0, RECENT_COUNT)} compact />
                ) : (
                  <EmptyState title="No incidents">Reported incidents appear here.</EmptyState>
                )
              }
            </QueryState>
          </Section>
          <SystemStatus />
        </div>
      </div>
    </div>
  )
}

function Section({ title, href, linkLabel, children }: { title: string; href: string; linkLabel: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-base font-semibold">{title}</h2>
        <Link href={href} className="text-sm font-medium text-primary underline-offset-4 hover:underline">{linkLabel}</Link>
      </div>
      {children}
    </section>
  )
}
