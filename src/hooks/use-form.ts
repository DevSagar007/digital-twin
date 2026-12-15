"use client"

import { useState } from "react"

import type { FieldErrors, Validator } from "@/lib/validation"

/** Reads what the user filled in: { title: "...", severity: "high" }. The name of each input is the key. */
export function readForm(form: HTMLFormElement): Record<string, unknown> {
  return Object.fromEntries(new FormData(form))
}

/**
 * Small form helper. The browser keeps the text of the inputs, this hook only
 * keeps the error messages. The rules come from lib/validation.ts.
 *
 * Pass your own `read` when a form has more than plain text fields.
 */
export function useForm<Input>(validate: Validator<Input>, read = readForm) {
  const [errors, setErrors] = useState<FieldErrors>({})

  /** Call on submit. Returns the checked input, or null after showing what is wrong. */
  function checkForm(form: HTMLFormElement): Input | null {
    const result = validate(read(form))
    if (result.success) {
      setErrors({})
      return result.data
    }
    setErrors(result.fieldErrors)
    focusFirstError(form, result.fieldErrors)
    return null
  }

  /** Call on every change. Removes a message as soon as the user has fixed the field. */
  function updateErrors(form: HTMLFormElement) {
    if (Object.keys(errors).length === 0) return
    const result = validate(read(form))
    setErrors(result.success ? {} : result.fieldErrors)
  }

  return { errors, setErrors, checkForm, updateErrors }
}

function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  for (const element of form.elements) {
    const name = element.getAttribute("name")
    if (element instanceof HTMLElement && name && errors[name]) {
      element.focus()
      return
    }
  }
}
