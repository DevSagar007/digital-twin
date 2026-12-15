"use client"

import { IncidentForm } from "@/components/incidents/incident-form"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { LoadingRows, QueryState } from "@/components/shared/query-state"
import { useTestbeds } from "@/hooks/use-queries"
import { useDraft } from "@/state/draft-context"

export function NewIncidentView({ testbedId }: { testbedId?: string }) {
  const testbeds = useTestbeds()
  const { isRestored } = useDraft()

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <PageHeader title="Report incident" description="Describe the problem so an administrator can act on it. Your text is kept in this tab until you send it." />
      <QueryState query={testbeds} what="testbeds">
        {(data) => {
          if (data.length === 0) {
            return <EmptyState title="No testbeds to report on">An administrator has to assign a testbed to you first.</EmptyState>
          }
          // The form reads its starting values once, so wait for the saved draft.
          if (!isRestored) return <LoadingRows label="Loading form" />
          return <IncidentForm testbeds={data} testbedId={testbedId} />
        }}
      </QueryState>
    </div>
  )
}
