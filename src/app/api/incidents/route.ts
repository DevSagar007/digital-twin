import { NextResponse } from "next/server"

import { validateIncident } from "@/lib/validation"
import { ApiError } from "@/server/api-error"
import { createIncident, listIncidents } from "@/server/data/incidents"
import { readBody, userRoute } from "@/server/route"

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

export const GET = userRoute(({ user }) => listIncidents(user))

export const POST = userRoute(async ({ user, request }) => {
  const key = request.headers.get("Idempotency-Key") ?? ""
  if (!UUID.test(key)) {
    throw new ApiError(400, "idempotency_key_required", "The request needs a valid Idempotency-Key header.")
  }
  const input = await readBody(request, validateIncident)
  const { incident, replayed } = createIncident(user, input, key)
  return NextResponse.json(incident, {
    status: replayed ? 200 : 201,
    headers: replayed ? { "Idempotent-Replayed": "true" } : undefined,
  })
})
