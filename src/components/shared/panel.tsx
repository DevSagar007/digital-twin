import { cn } from "@/lib/utils"

type Props = {
  title?: string
  /** Use 3 for a panel inside a section that already has its own heading. */
  headingLevel?: 2 | 3
  /** Shown on the right of the title, for example a link or a status. */
  action?: React.ReactNode
  className?: string
  children: React.ReactNode
}

/**
 * The white surface that groups content on every page. Lists go edge to edge;
 * notices, empty states and loading rows add their own space when inside one.
 */
export function Panel({ title, headingLevel = 2, action, className, children }: Props) {
  const Heading = headingLevel === 2 ? "h2" : "h3"
  return (
    <section data-slot="panel" className={cn("overflow-hidden rounded-lg border bg-card shadow-card", className)}>
      {title && (
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b px-4 py-2.5 sm:px-5">
          <Heading className="text-sm font-semibold">{title}</Heading>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
