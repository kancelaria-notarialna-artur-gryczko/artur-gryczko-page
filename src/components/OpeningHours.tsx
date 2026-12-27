import { openingHours } from '../content/openingHours.ts'
import { Missing } from './Missing.tsx'
import styles from './OpeningHours.module.css'

/** The opening hours, one row for each set of days with the same hours. */
export function OpeningHours() {
  return (
    <ul className={styles.hours}>
      {openingHours.map(({ days, hours }) => (
        <li key={days}>
          <span>{days}</span>
          {/* A line must not break around the dash in "8:00–15:30". */}
          <span>{hours?.replace(/–/g, '\u2060–\u2060') ?? <Missing />}</span>
        </li>
      ))}
    </ul>
  )
}
