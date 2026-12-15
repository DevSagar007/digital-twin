import { CircleCheck, OctagonAlert, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

const styles = {
  success: { icon: CircleCheck, className: "border-good-line bg-good-soft", iconClassName: "text-good" },
  warning: { icon: TriangleAlert, className: "border-warning-line bg-warning-soft", iconClassName: "text-warning" },
  error: { icon: OctagonAlert, className: "border-critical-line bg-critical-soft", iconClassName: "text-critical" },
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
  const { icon: Icon, className: toneClass, iconClassName } = styles[tone]
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex flex-col gap-3 rounded-lg border p-4 text-sm text-foreground in-data-[slot=panel]:m-4 sm:flex-row sm:items-start", toneClass, className)}
    >
      <div className="flex flex-1 gap-3">
        <Icon className={cn("mt-0.5 size-4 shrink-0", iconClassName)} aria-hidden="true" />
        <div className="flex max-w-prose flex-col gap-1">
          <p className="font-semibold">{title}</p>
          {children}
        </div>
      </div>
      {action && <div className="flex flex-wrap gap-2 pl-7 sm:self-center sm:pl-0">{action}</div>}
    </div>
  )
}
