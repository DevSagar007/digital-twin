import "server-only"

/** A time in the past, so the example data always looks recent. */
export function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()
}
