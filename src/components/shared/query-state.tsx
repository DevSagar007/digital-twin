"use client"

import type { UseQueryResult } from "@tanstack/react-query"

import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { formatClock } from "@/lib/format"
import { errorMessage } from "@/services/api-client"

/**
 * Handles the four states of every request in one place:
 * first load, failed first load, failed refresh (old data stays), and data.
 */
export function QueryState<T>({
  query,
  what,
  children,
}: {
  query: UseQueryResult<T>
  /** Plural noun for messages, for example "testbeds". */
  what: string
  children: (data: T) => React.ReactNode
}) {
  const { data, isError, error, isFetching, errorUpdateCount, dataUpdatedAt, refetch } = query

  const retry = (
    <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
      {isFetching ? "Trying…" : "Try again"}
    </Button>
  )

  if (data === undefined) {
    // errorUpdateCount keeps the error on screen while a background poll retries.
    if (isError || errorUpdateCount > 0) {
      return (
        <Notice tone="error" title={`Could not load ${what}`} action={retry}>
          <p>{error ? errorMessage(error) : "Trying again…"}</p>
        </Notice>
      )
    }
    return <LoadingRows label={`Loading ${what}`} />
  }

  return (
    <div className="flex flex-col gap-4">
      {isError && (
        <Notice tone="warning" title={`Could not refresh ${what}`} action={retry}>
          <p>Showing what was loaded at {formatClock(dataUpdatedAt)}. It may have changed since.</p>
        </Notice>
      )}
      {children(data)}
    </div>
  )
}

export function LoadingRows({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="flex flex-col gap-3 in-data-[slot=panel]:p-4">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  )
}
