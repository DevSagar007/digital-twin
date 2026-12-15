"use client"

import { FormField } from "@/components/shared/form-field"
import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { useForm } from "@/hooks/use-form"
import { useReviewIncident } from "@/hooks/use-mutations"
import { incidentStatus } from "@/lib/labels"
import { type Incident, INCIDENT_STATUSES } from "@/lib/types"
import { validateReview } from "@/lib/validation"
import { errorMessage } from "@/services/api-client"

/** Administrators only. The server checks the role again. */
export function ReviewForm({ incident, onSaved }: { incident: Incident; onSaved: () => void }) {
  const mutation = useReviewIncident()
  const { errors, checkForm, updateErrors } = useForm(validateReview)

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = checkForm(event.currentTarget)
    if (input) mutation.mutate({ id: incident.id, input }, { onSuccess: onSaved })
  }

  return (
    <form onChange={(event) => updateErrors(event.currentTarget)} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 border-t pt-5">
      <FormField id="review-status" label="Status">
        <NativeSelect id="review-status" name="status" className="w-full" defaultValue={incident.status}>
          {INCIDENT_STATUSES.map((status) => (
            <NativeSelectOption key={status} value={status}>{incidentStatus[status].label}</NativeSelectOption>
          ))}
        </NativeSelect>
      </FormField>
      <FormField id="review-note" label="Note for the reporter (optional)" error={errors.reviewNote}>
        <Textarea id="review-note" name="reviewNote" aria-invalid={!!errors.reviewNote} defaultValue={incident.reviewNote} />
      </FormField>
      {mutation.isError && (
        <Notice tone="error" title="The review was not saved"><p>{errorMessage(mutation.error)}</p></Notice>
      )}
      <Button type="submit" className="self-end" disabled={mutation.isPending}>
        {mutation.isPending ? "Saving…" : "Save review"}
      </Button>
    </form>
  )
}
