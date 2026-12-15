import { CircleCheck, CircleDot, Info, OctagonAlert, TriangleAlert, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { Tone } from "@/lib/labels"
import { cn } from "@/lib/utils"

const tones: Record<Tone, { icon: LucideIcon; className: string }> = {
  good: { icon: CircleCheck, className: "bg-emerald-50 text-emerald-800 ring-emerald-600/20" },
  warning: { icon: TriangleAlert, className: "bg-amber-50 text-amber-900 ring-amber-600/25" },
  serious: { icon: TriangleAlert, className: "bg-orange-100 text-orange-900 ring-orange-600/25" },
  critical: { icon: OctagonAlert, className: "bg-red-50 text-red-800 ring-red-600/20" },
  info: { icon: Info, className: "bg-blue-50 text-blue-800 ring-blue-600/20" },
  neutral: { icon: CircleDot, className: "bg-slate-100 text-slate-700 ring-slate-500/20" },
}

/** Status is always icon + text + colour, never colour alone. */
export function StatusBadge({ label, tone, className }: { label: string; tone: Tone; className?: string }) {
  const { icon: Icon, className: toneClass } = tones[tone]
  return (
    <Badge className={cn("rounded-md ring-1 ring-inset", toneClass, className)}>
      <Icon aria-hidden="true" />
      {label}
    </Badge>
  )
}
