"use client"

import { useEffect } from "react"

import "@/styles/globals.css"

/** Last safety net: shown when the root layout itself fails. It replaces that layout, so it needs html and body. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error) // Production: send to the error tracker.
  }, [error])

  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex max-w-xl flex-col items-start gap-4 p-6">
          <title>Something went wrong</title>
          <h1 className="text-xl font-semibold">The application could not be shown</h1>
          <p>Try again. If it keeps failing, contact your administrator.</p>
          <button type="button" onClick={retry} className="rounded-md border border-input bg-card px-4 py-2 font-medium">Try again</button>
        </main>
      </body>
    </html>
  )
}
