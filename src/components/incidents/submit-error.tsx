import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"
import { errorMessage, RequestError } from "@/services/api-client"

type Props = {
  error: Error
  onSubmitAsNew: () => void
  onDiscard: () => void
}

/**
 * A failed submit has three different meanings, and each needs its own way out.
 * Shown inside the form, so "Try again" simply submits that form once more.
 */
export function SubmitError({ error, onSubmitAsNew, onDiscard }: Props) {
  // 1. An earlier attempt was saved, and the text was changed after that.
  if (error instanceof RequestError && error.details.code === "already_submitted") {
    return (
      <Notice
        tone="warning"
        title={`${error.details.incidentId} already contains an earlier version`}
        action={
          <>
            <Button type="button" variant="outline" size="sm" onClick={onDiscard}>Keep only {error.details.incidentId}</Button>
            <Button type="button" variant="outline" size="sm" onClick={onSubmitAsNew}>Send as new incident</Button>
          </>
        }
      >
        <p>Your first attempt did arrive. Send this version only if it describes a different problem.</p>
      </Notice>
    )
  }

  // 2. No clear answer: the report may or may not have been saved.
  if (!(error instanceof RequestError) || error.isTemporary) {
    return (
      <Notice
        tone="error"
        title="We could not confirm your report"
        action={<Button type="submit" variant="outline" size="sm">Try again</Button>}
      >
        <p>{errorMessage(error)}</p>
        <p>Your text is still here. Trying again is safe and will not create a second incident.</p>
      </Notice>
    )
  }

  // 3. The server refused it: the user has to change something first.
  return (
    <Notice tone="error" title="The report was not accepted">
      <p>{errorMessage(error)}</p>
    </Notice>
  )
}
