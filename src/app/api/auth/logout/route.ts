import { route } from "@/server/route"
import { endSession } from "@/server/session"

export const POST = route(async () => {
  await endSession()
  return new Response(null, { status: 204 })
})
