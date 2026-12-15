import type { User } from "@/lib/types"
import { apiClient } from "@/services/api-client"

export async function login(userId: string) {
  const { data } = await apiClient.post<User>("/auth/login", { userId })
  return data
}

export async function logout() {
  await apiClient.post("/auth/logout")
}
