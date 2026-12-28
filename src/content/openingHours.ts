import { line, type Saved } from '../lib/saved.ts'
import data from './opening-hours.json' with { type: 'json' }

const days = [
  { key: 'monday', name: 'Poniedziałek', short: 'pon.' },
  { key: 'tuesday', name: 'Wtorek', short: 'wt.' },
  { key: 'wednesday', name: 'Środa', short: 'śr.' },
  { key: 'thursday', name: 'Czwartek', short: 'czw.' },
  { key: 'friday', name: 'Piątek', short: 'pt.' },
]

const saved: Saved<{ hours: string; exceptions: Record<string, string>; note: string }> = data

/** The sentence below the hours. */
export const hoursNote = line(saved?.note)

type Row = {
  /** For example "Poniedziałek–piątek" and "pon.–pt.". */
  days: string
  shortDays: string
  /** Missing hours are `null` and render a visible placeholder. */
  hours: string | null
}

export const dailyHours = days.map((day) => ({
  ...day,
  hours: line(saved?.exceptions?.[day.key]) || line(saved?.hours) || null,
}))

/** The opening hours, with one row for neighboring days that have the same hours. */
export const openingHours: Row[] = dailyHours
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
