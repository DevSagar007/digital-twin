"use client"

import { FormField } from "@/components/shared/form-field"
import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"
import { DialogClose, DialogFooter } from "@/components/ui/dialog"
import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { readForm, useForm } from "@/hooks/use-form"
import { useSaveTestbed } from "@/hooks/use-mutations"
import { testbedStatus } from "@/lib/labels"
import { type Testbed, TESTBED_STATUSES, type User } from "@/lib/types"
import { validateTestbed } from "@/lib/validation"
import { errorMessage } from "@/services/api-client"

const textFields = [
  { name: "name", label: "Name" },
  { name: "location", label: "Location" },
  { name: "partner", label: "Partner organisation" },
] as const

/** Checkboxes with the same name form one list, which needs getAll. */
function readTestbedForm(form: HTMLFormElement) {
  return { ...readForm(form), assignedEngineerIds: new FormData(form).getAll("assignedEngineerIds") }
}

type Props = {
  engineers: User[]
  /** Leave out to create a new testbed. */
  testbed?: Testbed
  onSaved: () => void
}

export function TestbedForm({ engineers, testbed, onSaved }: Props) {
  const mutation = useSaveTestbed()
  const { errors, checkForm, updateErrors } = useForm(validateTestbed, readTestbedForm)

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = checkForm(event.currentTarget)
    if (input) mutation.mutate({ id: testbed?.id, input }, { onSuccess: onSaved })
  }

  return (
    <form onChange={(event) => updateErrors(event.currentTarget)} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGroup className="gap-5">
        {textFields.map(({ name, label }) => (
          <FormField key={name} id={`testbed-${name}`} label={label} error={errors[name]}>
            <Input id={`testbed-${name}`} name={name} aria-invalid={!!errors[name]} defaultValue={testbed?.[name]} />
          </FormField>
        ))}
        <FormField id="testbed-description" label="Description (optional)" error={errors.description}>
          <Textarea id="testbed-description" name="description" aria-invalid={!!errors.description} defaultValue={testbed?.description} />
        </FormField>
        <FormField id="testbed-status" label="Status">
          <NativeSelect id="testbed-status" name="status" className="w-full" defaultValue={testbed?.status ?? "maintenance"}>
            {TESTBED_STATUSES.map((status) => (
              <NativeSelectOption key={status} value={status}>{testbedStatus[status].label}</NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
        <FieldSet className="gap-2">
          <FieldLegend variant="label" className="mb-1">Assigned engineers</FieldLegend>
          {engineers.map((engineer) => (
            <label key={engineer.id} className="flex min-h-8 items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                name="assignedEngineerIds"
                value={engineer.id}
                defaultChecked={testbed?.assignedEngineerIds.includes(engineer.id)}
                className="size-4 accent-primary"
              />
              {engineer.name}
            </label>
          ))}
        </FieldSet>
      </FieldGroup>

      {mutation.isError && (
        <Notice tone="error" title="The testbed was not saved"><p>{errorMessage(mutation.error)}</p></Notice>
      )}

      <DialogFooter className="border-t pt-5">
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Saving…" : "Save testbed"}</Button>
      </DialogFooter>
    </form>
  )
}
