import { Missing } from '../components/Missing.tsx'
import { OfficeMap } from '../components/OfficeMap.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { Photo } from '../components/Photo.tsx'
import { office } from '../content/office.ts'
import { longerHours, openingHours } from '../content/openingHours.ts'
import { pageMeta } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './ContactPage.module.css'

export function ContactPage() {
  usePageMeta(pageMeta.contact)

  return (
    <>
      <PageHeader
        title={t('Lokalizacja i kontakt')}
        lead={t('Termin wizyty w naszej Kancelarii najlepiej ustalić wcześniej, telefonicznie lub e-mailem.')}
      />

      <div className={`container ${styles.top}`}>
        <section id="kontakt" className={styles.contact}>
          <h2 className="visually-hidden">Dane kontaktowe</h2>
          <a className={styles.phone} href={office.phone.href}>
            {office.phone.label}
          </a>
          <a className={styles.mobile} href={office.mobile.href}>
            {office.mobile.label}
          </a>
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
          <p className={styles.longerHours}>{longerHours}</p>
        </section>
      </div>

      <section id="dojazd" className="container section">
        <div className={styles.mapHeader}>
          <h2>Dojazd</h2>
          <a className="button quiet" href={office.directionsUrl} target="_blank" rel="noreferrer">
            Wyznacz trasę
          </a>
        </div>
        <OfficeMap />
      </section>

      <section className={`container section ${styles.entrance}`}>
        <Photo photo={photos.entrance} className={`${styles.entrancePhoto} reveal`} />
        <div className="reveal">
          <h2>Jak nas znaleźć</h2>
          <p>
            {t('Kancelaria mieści się w centrum miasta, na I piętrze budynku położonego przy ulicy 1\u00a0Maja\u00a03 lok.\u00a0F (obok kina i Szkoły Muzycznej). Wejście od ulicy 1\u00a0Maja.')}
          </p>
          <p>
            {t('Bezpośrednio przed budynkiem, na dwóch parkingach i wzdłuż jezdni, dostępnych jest kilkanaście miejsc parkingowych. Wszystkie miejsca są ogólnodostępne.')}
          </p>
          <p>
            {t('Dostępność dla osób z niepełnosprawnościami: pomożemy w dotarciu do nas, zejdziemy do Państwa na parter, wesprzemy w zebraniu dokumentów do aktu.')}
          </p>
        </div>
      </section>
    </>
  )
}
