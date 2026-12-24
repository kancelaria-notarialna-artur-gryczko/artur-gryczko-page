import data from './opening-hours.json'

const days = {
  monday: 'Poniedziałek',
  tuesday: 'Wtorek',
  wednesday: 'Środa',
  thursday: 'Czwartek',
  friday: 'Piątek',
}

// The file is edited in Pages CMS (see .pages.yml), which can leave a value out.
const saved: Partial<Record<string, string | null>> = data

/** Missing hours are `null` and render a visible placeholder. */
export const openingHours = Object.entries(days).map(([key, day]) => ({
  day,
  hours: saved[key]?.trim() || null,
}))

/** One line for the home page, for example "pon.–pt. 9:00–16:00". */
export const openingHoursSummary = saved.summary?.trim() || null
