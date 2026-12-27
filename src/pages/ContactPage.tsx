import { Missing } from '../components/Missing.tsx'
import { OfficeMap } from '../components/OfficeMap.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { Photo } from '../components/Photo.tsx'
import { office } from '../content/office.ts'
import { hoursNote, openingHours } from '../content/openingHours.ts'
import { pageMeta } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './ContactPage.module.css'

export function ContactPage() {
  usePageMeta(pageMeta.contact)

  return (
    <>
      <PageHeader title={t('Lokalizacja i kontakt')} lead={texts.contact.lead} />

      <div className={`container ${styles.top}`}>
        <section id="kontakt" className={styles.contact}>
          <h2 className="visually-hidden">Dane kontaktowe</h2>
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
          <address>
            {office.officeName}
            <br />
            {office.notaryTitle} {office.notary}
            <br />
            {office.street}
            <br />
            {office.city}, {office.region}
          </address>
        </section>

        <section id="godziny">
          <h2>Godziny otwarcia</h2>
          <dl className={styles.hours}>
            {openingHours.map(({ days, hours }) => (
              <div key={days}>
                <dt>{days}</dt>
                <dd>{hours ?? <Missing />}</dd>
              </div>
            ))}
          </dl>
          {hoursNote && <p className={styles.hoursNote}>{hoursNote}</p>}
        </section>
      </div>

      <section id="dojazd" className="container section">
        <div className={styles.mapHeader}>
          <h2>Dojazd</h2>
          <a className="button quiet" href={office.directionsUrl} target="_blank" rel="noreferrer">
            Wyznacz trasę
          </a>
        </div>
        {office.coordinates && <OfficeMap {...office.coordinates} />}
      </section>

      <section className={`container section ${styles.entrance}`}>
        <Photo photo={photos.entrance} className={`${styles.entrancePhoto} reveal`} />
        <div className="reveal">
          <h2>Jak nas znaleźć</h2>
          {texts.contact.directions.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    </>
  )
}
