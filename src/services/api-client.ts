import axios from "axios"

import type { ApiErrorBody } from "@/server/api-error"

/** The only error type the UI has to deal with. */
export class RequestError extends Error {
  constructor(
    message: string,
    /** Undefined when no response arrived (offline, timeout). */
    readonly status?: number,
    readonly details: Partial<ApiErrorBody["error"]> = {}
  ) {
    super(message)
    this.name = "RequestError"
  }

  /** Worth retrying: no answer, or the server is temporarily failing. */
  get isTemporary() {
    return this.status === undefined || this.status >= 500
  }
}

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  timeout: 8_000,
})

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  if (!axios.isAxiosError<ApiErrorBody>(error)) throw error

  const status = error.response?.status
  const details = error.response?.data?.error
  if (details?.code === "unauthenticated") {
    // This module is not a component, and a full load also clears cached user data.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login")
  }
  if (details) throw new RequestError(details.message, status, details)
  if (error.code === "ECONNABORTED") throw new RequestError("The server took too long to answer.")
  throw new RequestError("Could not reach the server. Check your connection.", status)
})

export function errorMessage(error: unknown): string {
  return error instanceof RequestError ? error.message : "Something went wrong. Try again."
}
