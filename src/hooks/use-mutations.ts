"use client"

import { type QueryClient, useMutation, useQueryClient } from "@tanstack/react-query"

import { faultsQuery, healthQuery, incidentsQuery, testbedsQuery } from "@/lib/queries"
import { createIncident, reviewIncident } from "@/services/incidents"
import { saveFaults } from "@/services/system"
import { saveTestbed } from "@/services/testbeds"
import { useDraftDispatch } from "@/state/draft-context"

/**
 * Changing server data. Every hook works the same way: send the change, then
 * mark the cached data it affects as outdated, so it is fetched again.
 */
export function useCreateIncident() {
  const queryClient = useQueryClient()
  const dispatchDraft = useDraftDispatch()
  return useMutation({
    mutationFn: createIncident,
    // Defined here and not in the form, so it also runs when the user has left the page.
    onSuccess: (created) => {
      // Show it in the list right away. A retry can return an incident that is already there.
      queryClient.setQueryData(incidentsQuery.queryKey, (list) =>
        list && [created, ...list.filter((incident) => incident.id !== created.id)]
      )
      void refreshIncidents(queryClient)
      dispatchDraft({ type: "cleared" })
    },
  })
}

export function useReviewIncident() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: reviewIncident,
    onSuccess: () => refreshIncidents(queryClient),
  })
}

export function useSaveTestbed() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveTestbed,
    // ["testbeds"] also matches every ["testbeds", id], so the details page is refreshed too.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: testbedsQuery.queryKey }),
  })
}

/** Demo only, for the failure simulator. */
export function useSaveFaults() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveFaults,
    onSuccess: (saved) => {
      queryClient.setQueryData(faultsQuery.queryKey, saved)
      void queryClient.invalidateQueries({ queryKey: healthQuery.queryKey })
      void queryClient.invalidateQueries({ queryKey: ["telemetry"] })
    },
  })
}

/** Testbeds are included, because they show their number of open incidents. */
function refreshIncidents(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: incidentsQuery.queryKey }),
    queryClient.invalidateQueries({ queryKey: testbedsQuery.queryKey }),
  ])
}
