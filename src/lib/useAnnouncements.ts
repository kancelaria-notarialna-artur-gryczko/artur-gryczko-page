import { useEffect, useState } from 'react'
import { announcementsOn, officeToday, type Announcement } from '../content/announcements.ts'

/** The current announcements, newest first. */
export function useAnnouncements(): Announcement[] {
  const [today, setToday] = useState(officeToday)

  // A page left open past midnight catches up when the visitor returns to it.
  useEffect(() => {
    const update = () => setToday(officeToday())
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  return announcementsOn(today)
}
