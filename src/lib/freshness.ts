export const TELEMETRY_POLL_MS = 5_000
/** Three missed polls: one slow response does not raise an alarm. */
const STALE_AFTER_MS = 3 * TELEMETRY_POLL_MS

type FreshnessInput = {
  /** When the device took the reading (server clock). */
  recordedAt: string
  /** When the server built the response (server clock). */
  generatedAt: string
  /** When the browser received the response (browser clock). */
  receivedAt: number
  /** Current time (browser clock). */
  now: number
  /** The most recent refresh attempt failed. */
  refreshFailed: boolean
}

/**
 * Age = how old the reading already was when the server sent it, plus how long
 * the browser has held it. Each part uses a single clock, so a wrong clock on
 * the engineer's laptop cannot make old data look live.
 */
export function getFreshness({ recordedAt, generatedAt, receivedAt, now, refreshFailed }: FreshnessInput) {
  const ageOnArrival = Math.max(0, Date.parse(generatedAt) - Date.parse(recordedAt))
  const ageMs = ageOnArrival + Math.max(0, now - receivedAt)
  return { ageMs, isLive: !refreshFailed && ageMs <= STALE_AFTER_MS }
}
