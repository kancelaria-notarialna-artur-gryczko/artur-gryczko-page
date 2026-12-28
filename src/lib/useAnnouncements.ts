import { useLayoutEffect } from 'react'
import { announcementsOn, type Announcement } from '../content/announcements.ts'
import { officeToday } from './day.ts'
import { useToday } from './useToday.ts'

/** The current announcements, newest first. */
export function useAnnouncements(): Announcement[] {
  const today = useToday()

  // Until now the script in index.html kept outdated announcements hidden.
  useLayoutEffect(() => {
    if (today === officeToday()) delete document.documentElement.dataset.oldNews
  }, [today])

  return announcementsOn(today)
}
