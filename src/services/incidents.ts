import type { CreateIncidentInput, Incident, ReviewIncidentInput } from "@/lib/types"
import { apiClient } from "@/services/api-client"

export async function fetchIncidents() {
  const { data } = await apiClient.get<Incident[]>("/incidents")
  return data
}

export async function createIncident({ input, idempotencyKey }: { input: CreateIncidentInput; idempotencyKey: string }) {
  const { data } = await apiClient.post<Incident>("/incidents", input, {
    headers: { "Idempotency-Key": idempotencyKey },
  })
  return data
}

export async function reviewIncident({ id, input }: { id: string; input: ReviewIncidentInput }) {
  const { data } = await apiClient.patch<Incident>(`/incidents/${encodeURIComponent(id)}`, input)
  return data
}
