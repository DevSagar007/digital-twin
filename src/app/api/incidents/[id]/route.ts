import { validateReview } from "@/lib/validation"
import { reviewIncident } from "@/server/data/incidents"
import { readBody, userRoute } from "@/server/route"

export const PATCH = userRoute<RouteContext<"/api/incidents/[id]">>(async ({ user, request, context }) => {
  const { id } = await context.params
  return reviewIncident(user, id, await readBody(request, validateReview))
})
