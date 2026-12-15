"use client"

import { createContext, use } from "react"

import { can, type Permission } from "@/lib/permissions"
import type { User } from "@/lib/types"

const UserContext = createContext<User | null>(null)

export function UserProvider({ user, children }: { user: User; children: React.ReactNode }) {
  return <UserContext value={user}>{children}</UserContext>
}

function useUser(): User {
  const user = use(UserContext)
  if (!user) throw new Error("useUser must be used inside UserProvider")
  return user
}

export function useCan(permission: Permission): boolean {
  return can(useUser(), permission)
}
