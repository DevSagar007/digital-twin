import { getTelemetry } from "@/server/data/testbeds"
import { userRoute } from "@/server/route"

export const GET = userRoute<RouteContext<"/api/testbeds/[id]/telemetry">>(async ({ user, context }) => {
  const { id } = await context.params
  return getTelemetry(user, id)
})
