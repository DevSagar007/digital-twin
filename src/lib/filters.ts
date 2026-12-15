import type { Incident, Testbed } from "@/lib/types"

const matches = (search: string, ...fields: string[]) => {
  const needle = search.trim().toLowerCase()
  return fields.some((field) => field.toLowerCase().includes(needle))
}

export function filterTestbeds(testbeds: Testbed[], filters: { search: string; status: Testbed["status"] | "all" }) {
  return testbeds.filter(
    (t) =>
      (filters.status === "all" || t.status === filters.status) &&
      matches(filters.search, t.name, t.location, t.partner)
  )
}

export function filterIncidents(
  incidents: Incident[],
  filters: { search: string; status: Incident["status"] | "all"; severity: Incident["severity"] | "all" }
) {
  return incidents.filter(
    (i) =>
      (filters.status === "all" || i.status === filters.status) &&
      (filters.severity === "all" || i.severity === filters.severity) &&
      matches(filters.search, i.id, i.title, i.testbedName)
  )
}
