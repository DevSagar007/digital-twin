"use client"

import { createContext, type Dispatch, use, useReducer } from "react"

import type { Incident, Testbed } from "@/lib/types"

/** The search and filter choices of both lists. They stay set while moving between pages. */
type FiltersState = {
  testbeds: { search: string; status: Testbed["status"] | "all" }
  incidents: { search: string; status: Incident["status"] | "all"; severity: Incident["severity"] | "all" }
}

type FiltersAction =
  | { type: "testbedFiltersChanged"; change: Partial<FiltersState["testbeds"]> }
  | { type: "testbedFiltersCleared" }
  | { type: "incidentFiltersChanged"; change: Partial<FiltersState["incidents"]> }
  | { type: "incidentFiltersCleared" }

const initialFilters: FiltersState = {
  testbeds: { search: "", status: "all" },
  incidents: { search: "", status: "all", severity: "all" },
}

function filtersReducer(state: FiltersState, action: FiltersAction): FiltersState {
  switch (action.type) {
    case "testbedFiltersChanged":
      return { ...state, testbeds: { ...state.testbeds, ...action.change } }
    case "testbedFiltersCleared":
      return { ...state, testbeds: initialFilters.testbeds }
    case "incidentFiltersChanged":
      return { ...state, incidents: { ...state.incidents, ...action.change } }
    case "incidentFiltersCleared":
      return { ...state, incidents: initialFilters.incidents }
  }
}

const FiltersContext = createContext<FiltersState | null>(null)
const FiltersDispatchContext = createContext<Dispatch<FiltersAction> | null>(null)

export function FiltersProvider({ children }: { children: React.ReactNode }) {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters)
  return (
    <FiltersContext value={filters}>
      <FiltersDispatchContext value={dispatch}>{children}</FiltersDispatchContext>
    </FiltersContext>
  )
}

export function useFilters() {
  const filters = use(FiltersContext)
  if (!filters) throw new Error("useFilters must be used inside FiltersProvider")
  return filters
}

export function useFiltersDispatch() {
  const dispatch = use(FiltersDispatchContext)
  if (!dispatch) throw new Error("useFiltersDispatch must be used inside FiltersProvider")
  return dispatch
}
