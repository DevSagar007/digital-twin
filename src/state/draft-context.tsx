"use client"

import { createContext, type Dispatch, use, useEffect, useReducer } from "react"

import type { IncidentFormValues } from "@/lib/types"
import { restoreDraft, saveDraft } from "@/state/draft-storage"

/** The incident report that is not sent yet. It survives page changes and reloads. */
export type IncidentDraft = {
  values: IncidentFormValues
  /** Created at the first submit and kept for every retry of the same report. */
  idempotencyKey: string | null
}

type DraftState = IncidentDraft & {
  /** False until the draft saved in sessionStorage has been read. */
  isRestored: boolean
}

type DraftAction =
  | { type: "restored"; draft: IncidentDraft | null }
  | { type: "changed"; values: IncidentFormValues }
  | { type: "submitStarted"; idempotencyKey: string }
  | { type: "cleared" }

const emptyDraft: IncidentDraft = {
  values: { testbedId: "", title: "", description: "", category: "", severity: "" },
  idempotencyKey: null,
}

const initialDraft: DraftState = { ...emptyDraft, isRestored: false }

function draftReducer(state: DraftState, action: DraftAction): DraftState {
  switch (action.type) {
    case "restored":
      return { ...state, ...action.draft, isRestored: true }
    case "changed":
      return { ...state, values: action.values }
    case "submitStarted":
      return { ...state, idempotencyKey: action.idempotencyKey }
    case "cleared":
      return { ...state, ...emptyDraft }
  }
}

const DraftContext = createContext<DraftState | null>(null)
const DraftDispatchContext = createContext<Dispatch<DraftAction> | null>(null)

export function DraftProvider({ userId, children }: { userId: string; children: React.ReactNode }) {
  const [draft, dispatch] = useReducer(draftReducer, initialDraft)

  // sessionStorage does not exist on the server, so read it after the first render.
  useEffect(() => {
    dispatch({ type: "restored", draft: restoreDraft(userId) })
  }, [userId])

  useEffect(() => {
    if (draft.isRestored) saveDraft(userId, draft)
  }, [userId, draft])

  return (
    <DraftContext value={draft}>
      <DraftDispatchContext value={dispatch}>{children}</DraftDispatchContext>
    </DraftContext>
  )
}

export function useDraft() {
  const draft = use(DraftContext)
  if (!draft) throw new Error("useDraft must be used inside DraftProvider")
  return draft
}

export function useDraftDispatch() {
  const dispatch = use(DraftDispatchContext)
  if (!dispatch) throw new Error("useDraftDispatch must be used inside DraftProvider")
  return dispatch
}
