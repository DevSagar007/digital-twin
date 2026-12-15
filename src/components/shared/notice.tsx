import { CircleCheck, OctagonAlert, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

const styles = {
  success: { icon: CircleCheck, className: "border-emerald-600/30 bg-emerald-50 text-emerald-950" },
  warning: { icon: TriangleAlert, className: "border-amber-600/40 bg-amber-50 text-amber-950" },
  error: { icon: OctagonAlert, className: "border-red-600/30 bg-red-50 text-red-950" },
}

export function Notice({
  tone,
  title,
  children,
  action,
  className,
}: {
  tone: keyof typeof styles
  title: string
  children?: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  const { icon: Icon, className: toneClass } = styles[tone]
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex flex-col gap-3 rounded-lg border p-4 text-sm sm:flex-row sm:items-start", toneClass, className)}
    >
      <div className="flex flex-1 gap-3">
        <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <div className="flex max-w-prose flex-col gap-1">
          <p className="font-medium">{title}</p>
          {children}
        </div>
      </div>
      {action && <div className="flex flex-wrap gap-2 pl-7 sm:pl-0">{action}</div>}
    </div>
  )
}
