import type { SaveTestbedInput, Telemetry, Testbed, TestbedDetail } from "@/lib/types"
import { apiClient } from "@/services/api-client"

export async function fetchTestbeds() {
  const { data } = await apiClient.get<Testbed[]>("/testbeds")
  return data
}

export async function fetchTestbed(id: string) {
  const { data } = await apiClient.get<TestbedDetail>(`/testbeds/${encodeURIComponent(id)}`)
  return data
}

export async function fetchTelemetry(testbedId: string) {
  const { data } = await apiClient.get<Telemetry>(`/testbeds/${encodeURIComponent(testbedId)}/telemetry`)
  return data
}

/** Creates a testbed when there is no id, otherwise replaces the existing one. */
export async function saveTestbed({ id, input }: { id?: string; input: SaveTestbedInput }) {
  const { data } = id
    ? await apiClient.put<Testbed>(`/testbeds/${encodeURIComponent(id)}`, input)
    : await apiClient.post<Testbed>("/testbeds", input)
  return data
}
