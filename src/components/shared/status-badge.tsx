import { CircleCheck, CircleDot, Info, OctagonAlert, TriangleAlert, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { Tone } from "@/lib/labels"
import { cn } from "@/lib/utils"

/**
 * The loudness follows the urgency: good is quiet, critical is a solid block.
 * A list with one problem in it then shows that problem first.
 */
const tones: Record<Tone, { icon: LucideIcon; className: string }> = {
  good: { icon: CircleCheck, className: "border-border bg-card text-foreground [&>svg]:text-good" },
  info: { icon: Info, className: "border-info-line bg-info-soft text-info" },
  neutral: { icon: CircleDot, className: "border-neutral-line bg-neutral-soft text-neutral" },
  warning: { icon: TriangleAlert, className: "border-warning-line bg-warning-soft text-warning" },
  serious: { icon: TriangleAlert, className: "border-serious-line bg-serious-soft text-serious" },
  critical: { icon: OctagonAlert, className: "border-critical bg-critical text-primary-foreground" },
}

/** Status is always icon + text + colour, never colour alone. */
export function StatusBadge({ label, tone, className }: { label: string; tone: Tone; className?: string }) {
  const { icon: Icon, className: toneClass } = tones[tone]
  return (
    <Badge className={cn("h-6 gap-1.5 rounded-md transition-none", toneClass, className)}>
      <Icon aria-hidden="true" />
      {label}
    </Badge>
  )
}
