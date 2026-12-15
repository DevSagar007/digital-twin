import { FormField } from "@/components/shared/form-field"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { category, severityHelp } from "@/lib/labels"
import { INCIDENT_CATEGORIES, type IncidentFormValues, SEVERITIES, type Testbed } from "@/lib/types"
import type { FieldErrors } from "@/lib/validation"

type Props = {
  testbeds: Testbed[]
  startValues: IncidentFormValues
  errors: FieldErrors
}

/** The inputs of the report. Sending it is the job of incident-form.tsx. */
export function IncidentFields({ testbeds, startValues, errors }: Props) {
  return (
    <FieldGroup className="gap-6">
      <FormField id="testbedId" label="Testbed" error={errors.testbedId}>
        <NativeSelect id="testbedId" name="testbedId" className="w-full" aria-invalid={!!errors.testbedId} defaultValue={startValues.testbedId}>
          <NativeSelectOption value="">Choose a testbed</NativeSelectOption>
          {testbeds.map((testbed) => (
            <NativeSelectOption key={testbed.id} value={testbed.id}>{testbed.name}</NativeSelectOption>
          ))}
        </NativeSelect>
      </FormField>

      <FormField id="title" label="Title" error={errors.title}>
        <Input id="title" name="title" aria-invalid={!!errors.title} defaultValue={startValues.title} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="category" label="Category" error={errors.category}>
          <NativeSelect id="category" name="category" className="w-full" aria-invalid={!!errors.category} defaultValue={startValues.category}>
            <NativeSelectOption value="">Choose a category</NativeSelectOption>
            {INCIDENT_CATEGORIES.map((value) => (
              <NativeSelectOption key={value} value={value}>{category[value]}</NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>

        <FormField id="severity" label="Severity" error={errors.severity}>
          <NativeSelect id="severity" name="severity" className="w-full" aria-invalid={!!errors.severity} defaultValue={startValues.severity}>
            <NativeSelectOption value="">Choose a severity</NativeSelectOption>
            {SEVERITIES.map((value) => (
              <NativeSelectOption key={value} value={value}>{severityHelp[value]}</NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <FormField
        id="description"
        label="Description"
        description="What happened, since when, and what you already tried."
        error={errors.description}
      >
        <Textarea id="description" name="description" className="min-h-32" aria-invalid={!!errors.description} defaultValue={startValues.description} />
      </FormField>
    </FieldGroup>
  )
}
