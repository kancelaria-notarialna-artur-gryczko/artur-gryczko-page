import { t } from '../lib/text.ts'

/** What Pages CMS saves (see .pages.yml), after announcementTexts.ts has converted the texts. */
type Saved = Partial<Record<'title' | 'from' | 'to', string | null>> &
  Pick<Announcement, 'intro' | 'html' | 'plain'>

export type Announcement = {
  id: string
  title: string
  /** The short text for the home page. */
  intro: string
  /** The short text and the further text. */
  html: string
  /** The same without formatting. */
  plain: string
  /** The first and last day on which the announcement is shown (yyyy-mm-dd). */
  from: string
  to: string
}

/** The last day of an announcement that has none: three months after the first one. */
function defaultLastDay(from: string): string {
  const date = new Date(`${from}T00:00:00Z`)
  const dayOfMonth = date.getUTCDate()
  date.setUTCMonth(date.getUTCMonth() + 3)
  // November 30 plus three months is the last day of February, not March 2.
  if (date.getUTCDate() !== dayOfMonth) date.setUTCDate(0)
  return date.toISOString().slice(0, 10)
}

const files = import.meta.glob<Saved>('./announcements/*.json', { eager: true, import: 'default' })

const announcements: Announcement[] = Object.entries(files)
  .flatMap(([path, { title, from, to, ...texts }]) => {
    if (!title?.trim() || !from || Number.isNaN(Date.parse(from))) return []
    const id = path.replace(/^.*\/|\.json$/g, '')
    return { id, title: t(title.trim()), ...texts, from, to: to || defaultLastDay(from) }
  })
  .sort((a, b) => b.from.localeCompare(a.from) || b.id.localeCompare(a.id))

/** Today's date at the office, whatever the visitor's time zone (yyyy-mm-dd). */
export function officeToday(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date())
}

/** The announcements to show on the given day, newest first. */
export function announcementsOn(today: string): Announcement[] {
  return announcements.filter(({ from, to }) => from <= today && today <= to)
}
