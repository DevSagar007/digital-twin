import { getHealth } from "@/server/data/system"
import { userRoute } from "@/server/route"

export const GET = userRoute(() => getHealth())
