import { Icon } from '../components/Icon.tsx'
import { OfficeMap } from '../components/OfficeMap.tsx'
import { OpeningHours } from '../components/OpeningHours.tsx'
import { office } from '../content/office.ts'
import { hoursNote } from '../content/openingHours.ts'
import { pageMeta } from '../content/pages.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './ContactPage.module.css'

export function ContactPage() {
  usePageMeta(pageMeta.contact)

  return (
    <>
      <section className={styles.top}>
        <OfficeMap className={styles.map} />
        <div className={`container ${styles.over}`}>
          <div id="kontakt" className={styles.card}>
            <h1>{t('Lokalizacja i kontakt')}</h1>
            {texts.contact.lead && <p className={styles.lead}>{texts.contact.lead}</p>}
            <a className={styles.phone} href={office.phone.href}>
              {office.phone.label}
            </a>
            {office.secondPhone && (
              <a className={styles.secondPhone} href={office.secondPhone.href}>
                {office.secondPhone.label}
              </a>
            )}
            <a className={styles.email} href={`mailto:${office.email}`}>
              {office.email}
            </a>
          </div>
        </div>
      </section>

      <div className={`container ${styles.facts}`}>
        <section id="dojazd">
          <h2>Adres</h2>
          <address>
            {office.officeName}
            <br />
            {office.notaryTitle} {office.notary}
            <br />
            {office.street}
            <br />
            {office.city}, {office.region}
          </address>
          <a className="button" href={office.directionsUrl} target="_blank" rel="noreferrer">
            <Icon name="route" />
            Wyznacz trasę
          </a>
        </section>
        <section id="godziny">
          <h2>Godziny otwarcia</h2>
          <OpeningHours />
          {hoursNote && <p>{hoursNote}</p>}
        </section>
        <section className={styles.directions}>
          <h2>Jak nas znaleźć</h2>
          {texts.contact.directions.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
      </div>
    </>
  )
}
