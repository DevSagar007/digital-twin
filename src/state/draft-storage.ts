import type { IncidentDraft } from "@/state/draft-context"

/**
 * Keeps the unsent report through a page reload. sessionStorage is limited to
 * this tab and disappears when the tab closes. The user id is part of the key,
 * so the next person to sign in on a shared computer does not see the draft.
 */
const storageKey = (userId: string) => `incident-draft:${userId}`

export function restoreDraft(userId: string): IncidentDraft | null {
  try {
    const saved = sessionStorage.getItem(storageKey(userId))
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function saveDraft(userId: string, { values, idempotencyKey }: IncidentDraft) {
  try {
    sessionStorage.setItem(storageKey(userId), JSON.stringify({ values, idempotencyKey }))
  } catch {
    // Storage can be full or blocked. The draft still lives in memory.
  }
}

export function clearDrafts() {
  try {
    sessionStorage.clear()
  } catch {
    // Nothing to clear when storage is blocked.
  }
}
