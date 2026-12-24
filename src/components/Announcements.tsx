import { paths } from '../content/pages.ts'
import { excerpt } from '../lib/text.ts'
import { useAnnouncements } from '../lib/useAnnouncements.ts'
import styles from './Announcements.module.css'
import { AppLink } from './AppLink.tsx'
import { Icon } from './Icon.tsx'

const SHOWN = 2

/** The latest announcements. The whole box leads to the news page. Renders nothing when there are none. */
export function Announcements() {
  const announcements = useAnnouncements()
  if (announcements.length === 0) return null

  return (
    <section className={styles.announcements} aria-label="Aktualności">
      <ul>
        {announcements.slice(0, SHOWN).map(({ id, title, plain }) => (
          <li key={id}>
            <h2>{title}</h2>
            {plain && <p>{excerpt(plain, 150)}</p>}
          </li>
        ))}
      </ul>
      <AppLink to={paths.news}>
        Więcej w{'\u00a0'}aktualnościach
        <Icon name="arrow" size={18} />
      </AppLink>
    </section>
  )
}
