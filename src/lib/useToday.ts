import { useSyncExternalStore } from 'react'
import { officeToday } from './day.ts'

/** A page left open past midnight catches up when the visitor returns to it. */
function subscribe(update: () => void) {
  document.addEventListener('visibilitychange', update)
  return () => document.removeEventListener('visibilitychange', update)
}

/**
 * Today's date at the office. A page saved during the build starts with the day of the build,
 * so that it matches its HTML, and then changes to the current day.
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, officeToday, () => __BUILD_DAY__)
}
