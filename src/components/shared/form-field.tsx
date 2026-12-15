import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

type Props = {
  /** Must match the id of the input inside. */
  id: string
  label: string
  description?: string
  /** The message to show. Leave out when the value is fine. */
  error?: string
  children: React.ReactNode
}

/** Label, input and error message. Used by every form, so they all look and behave the same. */
export function FormField({ id, label, description, error, children }: Props) {
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      {children}
      <FieldError>{error}</FieldError>
    </Field>
  )
}
