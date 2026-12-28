import { paths } from '../content/pages.ts'
import { useAnnouncements } from '../lib/useAnnouncements.ts'
import styles from './Announcements.module.css'
import { AppLink } from './AppLink.tsx'
import { Icon } from './Icon.tsx'

/**
 * Only the newest announcement, so that the box stays small. The whole box leads to the news page,
 * which has them all. Renders nothing when there are none.
 */
export function Announcements() {
  const [latest] = useAnnouncements()
  if (!latest) return null

  return (
    <section className={styles.announcements} aria-label="Aktualności" data-news>
      <h2>{latest.title}</h2>
      {latest.intro && <p>{latest.intro}</p>}
      <AppLink to={paths.news}>
        Więcej w{'\u00a0'}aktualnościach
        <Icon name="arrow" size={18} />
      </AppLink>
    </section>
  )
}
