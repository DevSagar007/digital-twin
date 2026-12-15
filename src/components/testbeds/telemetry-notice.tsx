import type { UseQueryResult } from "@tanstack/react-query"

import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"
import { formatAge, formatClock } from "@/lib/format"
import type { Telemetry } from "@/lib/types"
import { errorMessage } from "@/services/api-client"

type Props = { query: UseQueryResult<Telemetry>; lastAnswerAgeMs: number }

/** Warns that the readings are old, or that there are none. */
export function TelemetryNotice({ query, lastAnswerAgeMs }: Props) {
  const { data, error, dataUpdatedAt, isFetching, refetch } = query

  return (
    <Notice
      tone="warning"
      title={data ? "Telemetry is not live" : "Telemetry is unavailable"}
      action={
        <Button variant="outline" size="sm" disabled={isFetching} onClick={() => refetch()}>
          {isFetching ? "Trying…" : "Try again"}
        </Button>
      }
    >
      {error && <p>{errorMessage(error)}</p>}
      {data ? (
        <p>
          Showing the last readings received at {formatClock(dataUpdatedAt)}, {formatAge(lastAnswerAgeMs)} ago.
          Do not use them as current values.
        </p>
      ) : (
        <p>There are no earlier readings to show. The device list below still works.</p>
      )}
      <p>The app keeps trying every 5 seconds.</p>
    </Notice>
  )
}
