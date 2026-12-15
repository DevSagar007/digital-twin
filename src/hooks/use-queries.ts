"use client"

import { useQuery } from "@tanstack/react-query"

import { faultsQuery, healthQuery, incidentsQuery, testbedQuery, testbedsQuery } from "@/lib/queries"

/**
 * Reading server data. Components that call the same hook share one cache
 * entry, so they always show the same data and send only one request.
 * Telemetry has its own hook, because it also works out whether data is live.
 */
export const useTestbeds = () => useQuery(testbedsQuery)
export const useTestbed = (id: string) => useQuery(testbedQuery(id))
export const useIncidents = () => useQuery(incidentsQuery)
export const useHealth = () => useQuery(healthQuery)
export const useFaults = () => useQuery(faultsQuery)
