import type { FieldErrors } from "@/lib/validation"

export type ApiErrorBody = {
  error: {
    code: string
    message: string
    fieldErrors?: FieldErrors
    incidentId?: string
  }
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly extra: Omit<ApiErrorBody["error"], "code" | "message"> = {}
  ) {
    super(message)
  }
}
