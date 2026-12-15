import { validateTestbed } from "@/lib/validation"
import { getTestbed, updateTestbed } from "@/server/data/testbeds"
import { readBody, userRoute } from "@/server/route"

type Context = RouteContext<"/api/testbeds/[id]">

export const GET = userRoute<Context>(async ({ user, context }) => {
  const { id } = await context.params
  return getTestbed(user, id)
})

export const PUT = userRoute<Context>(async ({ user, request, context }) => {
  const { id } = await context.params
  return updateTestbed(user, id, await readBody(request, validateTestbed))
})
