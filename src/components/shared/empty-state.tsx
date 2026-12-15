export function EmptyState({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-input bg-card px-6 py-12 text-center in-data-[slot=panel]:border-0">
      <p className="font-semibold">{title}</p>
      <p className="max-w-prose text-sm text-muted-foreground">{children}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
