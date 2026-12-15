"use client"

import { useRouter } from "next/navigation"
import { useRef } from "react"

import { useCreateIncident } from "@/hooks/use-mutations"
import type { CreateIncidentInput } from "@/lib/types"
import type { FieldErrors } from "@/lib/validation"
import { RequestError } from "@/services/api-client"
import { useDraft, useDraftDispatch } from "@/state/draft-context"

/**
 * Sends the report without ever creating it twice.
 *
 * One report keeps one key through all its retries. If an earlier attempt did
 * reach the server, the server recognises the key and returns that incident
 * instead of creating a second one.
 *
 * The refs are there for a fast double click. Both clicks run before React
 * renders again, so rendered values such as mutation.isPending are still old.
 * A ref changes at once, so the second click sees what the first one did.
 */
export function useSubmitIncident(showFieldErrors: (errors: FieldErrors) => void) {
  const router = useRouter()
  const mutation = useCreateIncident()
  const draft = useDraft()
  const dispatchDraft = useDraftDispatch()
  const isSending = useRef(false)
  const savedKey = useRef(draft.idempotencyKey)

  function send(input: CreateIncidentInput, { asNew = false } = {}) {
    if (isSending.current) return
    isSending.current = true

    const idempotencyKey = asNew || !savedKey.current ? crypto.randomUUID() : savedKey.current
    savedKey.current = idempotencyKey
    // Also kept in the draft, for a retry after leaving or reloading the page.
    dispatchDraft({ type: "submitStarted", idempotencyKey })

    mutation.mutate(
      { input, idempotencyKey },
      {
        onSuccess: (incident) => router.push(`/incidents?created=${incident.id}`),
        onError: (error) => {
          isSending.current = false
          // Put validation messages from the server under the matching inputs.
          if (error instanceof RequestError && error.details.fieldErrors) showFieldErrors(error.details.fieldErrors)
        },
      }
    )
  }

  return {
    send,
    error: mutation.error,
    // Stays busy after success until the incident list has opened.
    isBusy: mutation.isPending || mutation.isSuccess,
  }
}
