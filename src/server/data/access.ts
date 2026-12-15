import "server-only"

import { can, type Permission } from "@/lib/permissions"
import type { User } from "@/lib/types"
import { ApiError } from "@/server/api-error"
import { getStore } from "@/server/mock/store"
import type { StoredTestbed } from "@/server/mock/types"

/** Access rules shared by the other files in this folder. */

export function requirePermission(user: User, permission: Permission) {
  if (!can(user, permission)) {
    throw new ApiError(403, "forbidden", "Your role does not allow this action.")
  }
}

export function canSeeTestbed(user: User, testbed: StoredTestbed) {
  return can(user, "testbed:view-all") || testbed.assignedEngineerIds.includes(user.id)
}

/** Returns the testbed, or throws 404 (does not exist) or 403 (not assigned to this user). */
export function findTestbedFor(user: User, id: string): StoredTestbed {
  const testbed = getStore().testbeds.find((t) => t.id === id)
  if (!testbed) throw new ApiError(404, "not_found", "This testbed does not exist.")
  if (!canSeeTestbed(user, testbed)) throw new ApiError(403, "forbidden", "This testbed is not assigned to you.")
  return testbed
}
