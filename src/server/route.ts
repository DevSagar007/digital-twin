import "server-only"

import { NextResponse } from "next/server"

import type { User } from "@/lib/types"
import type { Validator } from "@/lib/validation"
import { ApiError, type ApiErrorBody } from "@/server/api-error"
import { getCurrentUser } from "@/server/session"

type Context = { params: Promise<unknown> }

const fail = (status: number, error: ApiErrorBody["error"]) =>
  NextResponse.json<ApiErrorBody>({ error }, { status })

/** Turns thrown errors into one consistent JSON shape. Internals are logged, never returned. */
export function route<C extends Context>(handler: (request: Request, context: C) => Promise<Response>) {
  return async (request: Request, context: C): Promise<Response> => {
    try {
      return await handler(request, context)
    } catch (error) {
      if (error instanceof ApiError) {
        return fail(error.status, { code: error.code, message: error.message, ...error.extra })
      }
      console.error(error)
      return fail(500, { code: "internal_error", message: "Something went wrong on the server." })
    }
  }
}

/** A route that requires a valid session. */
export function userRoute<C extends Context>(
  handler: (args: { user: User; request: Request; context: C }) => unknown
) {
  return route<C>(async (request, context) => {
    const user = await getCurrentUser()
    if (!user) throw new ApiError(401, "unauthenticated", "Your session has ended. Sign in again.")
    const result = await handler({ user, request, context })
    return result instanceof Response ? result : NextResponse.json(result)
  })
}

/** Reads the JSON body and checks it. Wrong input never reaches the handler. */
export async function readBody<T>(request: Request, validate: Validator<T>): Promise<T> {
  const body = await request.json().catch(() => null)
  const result = validate(body)
  if (!result.success) {
    throw new ApiError(422, "validation_failed", "Check the highlighted fields.", { fieldErrors: result.fieldErrors })
  }
  return result.data
}
