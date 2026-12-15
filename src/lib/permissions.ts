import type { Role } from "@/lib/types"

/**
 * One permission table, used by the UI to decide what to show and by the API
 * to decide what to allow. Hiding a button is a convenience; the API check is
 * the actual security boundary.
 */
const PERMISSIONS = {
  "testbed:view-all": ["administrator"],
  "testbed:manage": ["administrator"],
  "incident:report": ["engineer", "administrator"],
  "incident:review": ["administrator"],
} as const satisfies Record<string, readonly Role[]>

export type Permission = keyof typeof PERMISSIONS

export function can(user: { role: Role }, permission: Permission): boolean {
  return (PERMISSIONS[permission] as readonly Role[]).includes(user.role)
}
