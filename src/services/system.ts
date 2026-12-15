import type { Faults, Health } from "@/lib/types"
import { apiClient } from "@/services/api-client"

export async function fetchHealth() {
  const { data } = await apiClient.get<Health>("/health")
  return data
}

export async function fetchFaults() {
  const { data } = await apiClient.get<Faults>("/demo/faults")
  return data
}

export async function saveFaults(faults: Faults) {
  const { data } = await apiClient.put<Faults>("/demo/faults", faults)
  return data
}
