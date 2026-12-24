import { t } from '../lib/text.ts'

/** The first and last day on which an announcement is shown (yyyy-mm-dd). */
type Period = { from: string; to: string }
type Saved = Partial<Record<'title' | 'text' | keyof Period, string | null>>

export type Announcement = Period & { id: string; title: string; text: string }

// One file per announcement, written by Pages CMS (see .pages.yml).
const files = import.meta.glob<Saved>('./announcements/*.json', { eager: true, import: 'default' })

const announcements: Announcement[] = Object.entries(files)
  .map(([id, saved]) => ({
    id,
    title: t(saved.title?.trim() ?? ''),
    text: t(saved.text?.trim() ?? ''),
    from: saved.from ?? '',
    to: saved.to ?? '',
  }))
  .filter(({ title, from, to }) => title && from && to)
  .sort((a, b) => b.from.localeCompare(a.from) || b.id.localeCompare(a.id))

/** Today's date at the office, whatever the visitor's time zone (yyyy-mm-dd). */
export function officeToday(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date())
}

/** The announcements to show on the given day, newest first. */
export function announcementsOn(today: string): Announcement[] {
  return announcements.filter(({ from, to }) => from <= today && today <= to)
}
