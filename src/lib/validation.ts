import {
  type CreateIncidentInput, type Faults, INCIDENT_CATEGORIES, INCIDENT_STATUSES, type LoginInput,
  type ReviewIncidentInput, type SaveTestbedInput, SEVERITIES, TESTBED_STATUSES,
} from "@/lib/types"

/**
 * The rules for everything a user can send. The forms and the API use the same
 * rules: the form gives quick feedback, the API is the check that counts.
 */

/** One message per wrong field, for example { title: "Use at least 5 characters." } */
export type FieldErrors = Record<string, string>
export type ValidationResult<T> = { success: true; data: T } | { success: false; fieldErrors: FieldErrors }
export type Validator<T> = (input: unknown) => ValidationResult<T>

/** Returns a message when the value is wrong, and undefined when it is fine. */
type Rule = (value: unknown) => string | undefined

function text({ min = 0, max, tooShort = "Fill in this field." }: { min?: number; max: number; tooShort?: string }): Rule {
  return (value) => {
    if (typeof value !== "string") return "This must be text."
    if (value.length < min) return tooShort
    if (value.length > max) return `Use no more than ${max} characters.`
  }
}

function oneOf(options: readonly string[], message = "Choose one of the options."): Rule {
  return (value) => (typeof value === "string" && options.includes(value) ? undefined : message)
}

function listOfText(max: number): Rule {
  return (value) => {
    const isValid = Array.isArray(value) && value.length <= max && value.every((item) => typeof item === "string")
    return isValid ? undefined : "This list is not valid."
  }
}

/** Builds a validator from one rule per field. TypeScript reports an error when a field has no rule. */
function createValidator<T>(rules: Record<keyof T, Rule>): Validator<T> {
  return (input) => {
    if (typeof input !== "object" || input === null) return { success: false, fieldErrors: {} }

    const data: Record<string, unknown> = {}
    const fieldErrors: FieldErrors = {}

    for (const [field, rule] of Object.entries<Rule>(rules)) {
      const value = (input as Record<string, unknown>)[field]
      data[field] = typeof value === "string" ? value.trim() : value
      const message = rule(data[field])
      if (message) fieldErrors[field] = message
    }
    // Refuse extra fields, so nobody can set a status or an id this way.
    for (const field of Object.keys(input)) {
      if (!Object.hasOwn(rules, field)) fieldErrors[field] = "This field is not allowed."
    }

    if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors }
    // Safe: every field of T has passed its rule, and there are no other fields.
    return { success: true, data: data as T }
  }
}

export const validateIncident = createValidator<CreateIncidentInput>({
  testbedId: text({ min: 1, max: 100, tooShort: "Choose the affected testbed." }),
  title: text({ min: 5, max: 100, tooShort: "Use at least 5 characters so others can recognise the problem." }),
  description: text({ min: 20, max: 2000, tooShort: "Describe what happened in at least 20 characters." }),
  category: oneOf(INCIDENT_CATEGORIES, "Choose a category."),
  severity: oneOf(SEVERITIES, "Choose a severity."),
})

export const validateReview = createValidator<ReviewIncidentInput>({
  status: oneOf(INCIDENT_STATUSES),
  reviewNote: text({ max: 1000 }),
})

export const validateTestbed = createValidator<SaveTestbedInput>({
  name: text({ min: 3, max: 60, tooShort: "Use at least 3 characters." }),
  location: text({ min: 2, max: 60, tooShort: "Enter a location." }),
  partner: text({ min: 2, max: 60, tooShort: "Enter the partner organisation." }),
  description: text({ max: 300 }),
  status: oneOf(TESTBED_STATUSES),
  assignedEngineerIds: listOfText(20),
})

export const validateLogin = createValidator<LoginInput>({
  userId: text({ min: 1, max: 50 }),
})

export const validateFaults = createValidator<Faults>({
  telemetry: oneOf(["ok", "down"]),
  incidentSubmit: oneOf(["ok", "down", "lost-response"]),
})
