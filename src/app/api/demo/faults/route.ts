import { validateFaults } from "@/lib/validation"
import { ApiError } from "@/server/api-error"
import { isFailureSimulatorEnabled, getFaults, setFaults } from "@/server/data/system"
import { readBody, userRoute } from "@/server/route"

// Presentation aid: makes parts of the mock backend fail on purpose.
function assertEnabled() {
  if (!isFailureSimulatorEnabled()) throw new ApiError(404, "not_found", "Not found.")
}

export const GET = userRoute(() => {
  assertEnabled()
  return getFaults()
})

export const PUT = userRoute(async ({ request }) => {
  assertEnabled()
  return setFaults(await readBody(request, validateFaults))
})
