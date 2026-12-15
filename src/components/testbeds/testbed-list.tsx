"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { FilterSelect } from "@/components/shared/filter-select"
import { PageHeader } from "@/components/shared/page-header"
import { Panel } from "@/components/shared/panel"
import { QueryState } from "@/components/shared/query-state"
import { SearchInput } from "@/components/shared/search-input"
import { TestbedFormDialog } from "@/components/testbeds/testbed-form-dialog"
import { TestbedRows } from "@/components/testbeds/testbed-rows"
import { Button } from "@/components/ui/button"
import { useTestbeds } from "@/hooks/use-queries"
import { useCan } from "@/state/user-context"
import { filterTestbeds } from "@/lib/filters"
import { testbedStatus } from "@/lib/labels"
import { TESTBED_STATUSES, type User } from "@/lib/types"
import { useFilters, useFiltersDispatch } from "@/state/filters-context"

export function TestbedList({ engineers }: { engineers: User[] }) {
  const testbeds = useTestbeds()
  const filters = useFilters().testbeds
  const dispatch = useFiltersDispatch()
  const canManage = useCan("testbed:manage")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Testbeds"
        description={canManage ? "All testbeds on the platform." : "The testbeds assigned to you."}
        actions={canManage && <TestbedFormDialog engineers={engineers} trigger={<Button />} triggerLabel="Add testbed" />}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput
          label="Search name, location or partner"
          value={filters.search}
          onChange={(search) => dispatch({ type: "testbedFiltersChanged", change: { search } })}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          options={TESTBED_STATUSES.map((value) => ({ value, label: testbedStatus[value].label }))}
          onChange={(status) => dispatch({ type: "testbedFiltersChanged", change: { status } })}
        />
      </div>

      <QueryState query={testbeds} what="testbeds">
        {(data) => {
          if (data.length === 0) {
            return <EmptyState title="No testbeds yet">An administrator has to assign a testbed to you first.</EmptyState>
          }
          const visible = filterTestbeds(data, filters)
          if (visible.length === 0) {
            return (
              <EmptyState
                title="No testbeds match"
                action={<Button variant="outline" onClick={() => dispatch({ type: "testbedFiltersCleared" })}>Clear filters</Button>}
              >
                Try another search word or status.
              </EmptyState>
            )
          }
          return (
            <div className="flex flex-col gap-3">
              <p aria-live="polite" className="text-sm text-muted-foreground">
                Showing {visible.length} of {data.length}
              </p>
              <Panel>
                <TestbedRows testbeds={visible} detailed />
              </Panel>
            </div>
          )
        }}
      </QueryState>
    </div>
  )
}
