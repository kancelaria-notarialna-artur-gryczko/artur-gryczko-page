import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Disclosure } from '../components/Disclosure.tsx'
import { NotariatLogo } from '../components/NotariatLogo.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { pageMeta } from '../content/pages.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { useAnnouncements } from '../lib/useAnnouncements.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './NewsPage.module.css'

const SHOWN_AT_FIRST = 3

export function NewsPage() {
  usePageMeta(pageMeta.news)

  const { hash } = useLocation()
  const announcements = useAnnouncements()
  const [olderRequested, setOlderRequested] = useState(false)

  const older = announcements.slice(SHOWN_AT_FIRST)
  const showOlder = olderRequested || older.some(({ id }) => hash === `#${id}`)
  const firstOlderId = older[0]?.id

  // The button is gone after the click, so the keyboard focus moves to the first entry it revealed.
  useEffect(() => {
    if (olderRequested && firstOlderId) document.getElementById(firstOlderId)?.querySelector('summary')?.focus()
  }, [olderRequested, firstOlderId])

  return (
    <>
      <PageHeader title="Aktualności" lead={texts.newsLead} />
      <div className={`container ${styles.news}`} data-news>
        {announcements.length === 0 && (
          <div className={styles.none}>
            <NotariatLogo />
            <p>{t('Obecnie nie ma nowych ogłoszeń.')}</p>
          </div>
        )}
        {(showOlder ? announcements : announcements.slice(0, SHOWN_AT_FIRST)).map(({ id, title, from, html }) => (
          <Disclosure key={id} id={id} title={title} date={from} heading="h2">
            <div className={styles.text} dangerouslySetInnerHTML={{ __html: html }} />
          </Disclosure>
        ))}
        {older.length > 0 && !showOlder && (
          <button type="button" className="button quiet" onClick={() => setOlderRequested(true)}>
            Starsze ogłoszenia ({older.length})
          </button>
        )}
      </div>
    </>
  )
}
