import "server-only"

import type { User } from "@/lib/types"
import { requirePermission } from "@/server/data/access"
import { getStore } from "@/server/mock/store"

export function findUser(id: string): User | undefined {
  return getStore().users.find((user) => user.id === id)
}

export function listEngineers(user: User): User[] {
  requirePermission(user, "testbed:manage")
  return getStore().users.filter((item) => item.role === "engineer")
}

/** Mock sign-in only: a real system would never list its accounts publicly. */
export function listDemoAccounts(): User[] {
  return getStore().users
}
