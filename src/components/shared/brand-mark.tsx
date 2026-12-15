import { Waypoints } from "lucide-react"

/** The logo: connected points, for twins that are linked to real equipment. The browser tab uses the same logo: app/icon.svg. */
export function BrandMark() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
      <Waypoints className="size-4.5" aria-hidden="true" />
    </span>
  )
}
