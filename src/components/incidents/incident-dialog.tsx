"use client"

import { ReviewForm } from "@/components/incidents/review-form"
import { StatusBadge } from "@/components/shared/status-badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useCan } from "@/state/user-context"
import { formatDateTime } from "@/lib/format"
import { category, incidentStatus, severity } from "@/lib/labels"
import type { Incident } from "@/lib/types"

export function IncidentDialog({ incident, onClose }: { incident?: Incident; onClose: () => void }) {
  const canReview = useCan("incident:review")

  return (
    <Dialog open={!!incident} onOpenChange={(open) => !open && onClose()}>
      {incident && (
        <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="pr-8 text-base leading-snug">{incident.title}</DialogTitle>
            <DialogDescription>
              {incident.id}, {incident.testbedName}. Reported by {incident.reportedBy.name} on {formatDateTime(incident.createdAt)}.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge {...severity[incident.severity]} />
            <StatusBadge {...incidentStatus[incident.status]} />
            <span className="text-muted-foreground">{category[incident.category]}</span>
          </div>
          <p className="break-words whitespace-pre-wrap">{incident.description}</p>
          {canReview ? (
            <ReviewForm key={incident.id} incident={incident} onSaved={onClose} />
          ) : (
            incident.reviewNote && (
              <div className="rounded-md bg-muted p-3">
                <p className="font-medium">Administrator note</p>
                <p className="break-words whitespace-pre-wrap">{incident.reviewNote}</p>
              </div>
            )
          )}
        </DialogContent>
      )}
    </Dialog>
  )
}
