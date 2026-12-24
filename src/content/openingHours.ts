import { t } from '../lib/text.ts'
import data from './opening-hours.json'

export const longerHours = t('W zależności od potrzeb konkretnej sprawy wydłużymy dla Państwa godziny urzędowania.')

const days = [
  { key: 'monday', name: 'Poniedziałek', short: 'pon.' },
  { key: 'tuesday', name: 'Wtorek', short: 'wt.' },
  { key: 'wednesday', name: 'Środa', short: 'śr.' },
  { key: 'thursday', name: 'Czwartek', short: 'czw.' },
  { key: 'friday', name: 'Piątek', short: 'pt.' },
]

// The file is edited in Pages CMS (see .pages.yml), which can leave a value out.
const { hours: usual, exceptions }: { hours?: string | null; exceptions?: Record<string, string | null> | null } = data

type Row = {
  /** For example "Poniedziałek–piątek" and "pon.–pt.". */
  days: string
  shortDays: string
  /** Missing hours are `null` and render a visible placeholder. */
  hours: string | null
}

/** The opening hours, with one row for neighboring days that have the same hours. */
export const openingHours: Row[] = days
  .map((day) => ({ ...day, hours: exceptions?.[day.key]?.trim() || usual?.trim() || null }))
  .reduce<{ first: (typeof days)[number]; last: (typeof days)[number]; hours: string | null }[]>((rows, day) => {
    const row = rows.at(-1)
    if (row?.hours === day.hours) row.last = day
    else rows.push({ first: day, last: day, hours: day.hours })
    return rows
  }, [])
  .map(({ first, last, hours }) => ({
    days: first === last ? first.name : `${first.name}–${last.name.toLowerCase()}`,
    shortDays: first === last ? first.short : `${first.short}–${last.short}`,
    hours,
  }))
