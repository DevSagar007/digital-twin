"use client"

import { useEffect, useState } from "react"

/** Current time, updated every second, so data ages on screen even when no request succeeds. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1_000)
    return () => clearInterval(timer)
  }, [])
  return now
}
