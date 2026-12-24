import { useEffect, useState } from 'react'
import { announcementsOn, officeToday } from '../content/announcements.ts'
import styles from './Announcements.module.css'

const SHOWN_AT_FIRST = 2

/** The current announcements. Renders nothing when there are none. */
export function Announcements() {
  const [today, setToday] = useState(officeToday)
  const [showAll, setShowAll] = useState(false)

  // A page left open past midnight catches up when the visitor returns to it.
  useEffect(() => {
    const update = () => setToday(officeToday())
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  const current = announcementsOn(today)
  if (current.length === 0) return null

  const shown = showAll ? current : current.slice(0, SHOWN_AT_FIRST)

  return (
    <section className={styles.announcements} aria-labelledby="ogloszenia">
      <h2 id="ogloszenia">Ogłoszenia</h2>
      <ul>
        {shown.map(({ id, title, text }) => (
          <li key={id}>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
          </li>
        ))}
      </ul>
      {current.length > SHOWN_AT_FIRST && (
        <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Pokaż mniej' : `Pokaż wszystkie (${current.length})`}
        </button>
      )}
    </section>
  )
}
