import { NextResponse } from "next/server"

import { validateLogin } from "@/lib/validation"
import { ApiError } from "@/server/api-error"
import { findUser } from "@/server/data/users"
import { readBody, route } from "@/server/route"
import { startSession } from "@/server/session"

// MOCK: picks an account without a password. Replace with the organisation's
// identity provider (OpenID Connect) before any real use.
export const POST = route(async (request) => {
  const { userId } = await readBody(request, validateLogin)
  const user = findUser(userId)
  if (!user) throw new ApiError(401, "unknown_account", "This demo account does not exist.")
  await startSession(user.id)
  return NextResponse.json(user)
})
