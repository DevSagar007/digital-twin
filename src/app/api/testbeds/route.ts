import { NextResponse } from "next/server"

import { validateTestbed } from "@/lib/validation"
import { createTestbed, listTestbeds } from "@/server/data/testbeds"
import { readBody, userRoute } from "@/server/route"

export const GET = userRoute(({ user }) => listTestbeds(user))

export const POST = userRoute(async ({ user, request }) => {
  const input = await readBody(request, validateTestbed)
  return NextResponse.json(createTestbed(user, input), { status: 201 })
})
