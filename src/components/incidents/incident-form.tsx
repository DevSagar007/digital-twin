"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useRef, useState } from "react"

import { IncidentFields } from "@/components/incidents/incident-fields"
import { SubmitError } from "@/components/incidents/submit-error"
import { Button, buttonVariants } from "@/components/ui/button"
import { readForm, useForm } from "@/hooks/use-form"
import { useSubmitIncident } from "@/hooks/use-submit-incident"
import type { IncidentFormValues, Testbed } from "@/lib/types"
import { validateIncident } from "@/lib/validation"
import { useDraft, useDraftDispatch } from "@/state/draft-context"

export function IncidentForm({ testbeds, testbedId }: { testbeds: Testbed[]; testbedId?: string }) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const draft = useDraft()
  const dispatchDraft = useDraftDispatch()

  // The form starts with the saved draft. Coming from a testbed page preselects that testbed.
  const [startValues] = useState<IncidentFormValues>(() => {
    const isKnownTestbed = testbeds.some((testbed) => testbed.id === testbedId)
    return isKnownTestbed && testbedId ? { ...draft.values, testbedId } : draft.values
  })

  const { errors, setErrors, checkForm, updateErrors } = useForm(validateIncident)
  const { send, error, isBusy } = useSubmitIncident(setErrors)

  // Save every change, so a failed request, another page or a reload loses nothing.
  function handleChange(event: React.ChangeEvent<HTMLFormElement>) {
    const form = event.currentTarget
    dispatchDraft({ type: "changed", values: readForm(form) as IncidentFormValues })
    updateErrors(form)
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = checkForm(event.currentTarget)
    if (input) send(input)
  }

  function submitAsNew() {
    const input = formRef.current && checkForm(formRef.current)
    if (input) send(input, { asNew: true })
  }

  function discard() {
    dispatchDraft({ type: "cleared" })
    router.push("/incidents")
  }

  return (
    <form
      ref={formRef}
      onChange={handleChange}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-lg border bg-card p-4 shadow-card sm:p-6"
    >
      <IncidentFields testbeds={testbeds} startValues={startValues} errors={errors} />

      {error && <SubmitError error={error} onSubmitAsNew={submitAsNew} onDiscard={discard} />}

      <div className="flex flex-wrap justify-end gap-2 border-t pt-5">
        <Link href="/incidents" className={buttonVariants({ variant: "outline" })}>Cancel</Link>
        <Button type="submit" disabled={isBusy}>{isBusy ? "Sending…" : "Send report"}</Button>
      </div>
    </form>
  )
}
