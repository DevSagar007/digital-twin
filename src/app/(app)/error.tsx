"use client"

import { useEffect } from "react"

import { Notice } from "@/components/shared/notice"
import { Button } from "@/components/ui/button"

/** Safety net for unexpected errors. Failed requests are handled inside each view. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error) // Production: send to the error tracker.
  }, [error])

  return (
    <Notice tone="error" title="This page could not be shown" action={<Button variant="outline" size="sm" onClick={retry}>Try again</Button>}>
      <p>The rest of the application still works. Try again, or choose another page in the menu.</p>
    </Notice>
  )
}
