/**
 * Pretty-print a JSON value. Returns the input string unchanged if it's not
 * valid JSON so the UI can still display it.
 */
export function prettyJSON(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

/**
 * Format a UTC date string to a localised, human-readable representation.
 */
export function formatDate(iso?: string): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

/**
 * Truncate a string to maxLen characters, appending "…" if truncated.
 */
export function truncate(str: string, maxLen = 80): string {
  return str.length <= maxLen ? str : str.slice(0, maxLen) + '…'
}

/**
 * Extract an Axios/API error message from an unknown thrown value.
 */
export function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  if (typeof err === 'string') return err
  return 'An unexpected error occurred.'
}

/**
 * Returns true when the error is a timeout or a no-response network failure —
 * the kind that happens when a free-tier backend is spinning up from idle.
 */
export function isWakeUpError(err: unknown): boolean {
  if (err instanceof Error) return err.message === '__WAKE_UP__'
  return false
}
