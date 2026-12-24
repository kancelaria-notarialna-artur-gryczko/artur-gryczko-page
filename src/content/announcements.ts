import { t } from '../lib/text.ts'

/** What Pages CMS saves (see .pages.yml), after announcementTexts.ts has converted the text. */
type Saved = Partial<Record<'title' | 'from' | 'to' | 'period', string | null>> & { html: string; plain: string }

export type Announcement = {
  id: string
  title: string
  html: string
  /** The text without formatting. */
  plain: string
  /** The first and last day on which the announcement is shown (yyyy-mm-dd). */
  from: string
  to: string
}

/** How long an announcement is shown when no period and no last day are given. */
const DEFAULT_PERIOD = '3m'

/** The day that is a period such as "14d" or "3m" after the given one. */
function addPeriod(day: string, period: string): string {
  const date = new Date(`${day}T00:00:00Z`)
  const dayOfMonth = date.getUTCDate()
  const amount = Number.parseInt(period)
  if (period.endsWith('d')) {
    date.setUTCDate(dayOfMonth + amount)
  } else {
    date.setUTCMonth(date.getUTCMonth() + amount)
    // November 30 plus three months is the last day of February, not March 2.
    if (date.getUTCDate() !== dayOfMonth) date.setUTCDate(0)
  }
  return date.toISOString().slice(0, 10)
}

const files = import.meta.glob<Saved>('./announcements/*.json', { eager: true, import: 'default' })

const announcements: Announcement[] = Object.entries(files)
  .flatMap(([path, { title, from, to, period, html, plain }]) => {
    if (!title?.trim() || !from || Number.isNaN(Date.parse(from))) return []
    const id = path.replace(/^.*\/|\.json$/g, '')
    return { id, title: t(title.trim()), html, plain, from, to: to || addPeriod(from, period || DEFAULT_PERIOD) }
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
