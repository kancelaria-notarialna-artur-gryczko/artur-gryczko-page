import { useMemo } from 'react'
import { office } from '../content/office.ts'
import { hoursNote } from '../content/openingHours.ts'
import { paths } from '../content/pages.ts'
import { BACKDROP_HEIGHT, BACKDROP_WIDTH, landPlots } from '../lib/patterns.ts'
import { AppLink } from './AppLink.tsx'
import styles from './ContactBand.module.css'
import { Icon } from './Icon.tsx'
import { OpeningHours } from './OpeningHours.tsx'

/** The end of every page: how to call, write or come. */
export function ContactBand() {
  const plots = useMemo(() => landPlots(), [])

  return (
    <section className={styles.band} aria-labelledby="zapraszamy">
      <svg
        className={styles.plots}
        viewBox={`0 0 ${BACKDROP_WIDTH} ${BACKDROP_HEIGHT}`}
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
      >
        <path d={plots} />
      </svg>
      <div className={`container ${styles.grid}`}>
        <div className={styles.call}>
          <h2 id="zapraszamy">Zapraszamy do kancelarii</h2>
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
        <dl className={styles.facts}>
          <div>
            <dt>Adres</dt>
            <dd>
              {office.street}
              <br />
              {office.city}
            </dd>
            <dd>
              <AppLink className={styles.route} to={`${paths.contact}#dojazd`}>
                Zobacz dojazd
                <Icon name="arrow" size={18} />
              </AppLink>
            </dd>
          </div>
          <div>
            <dt>Godziny otwarcia</dt>
            <dd>
              <OpeningHours />
            </dd>
            {hoursNote && <dd className={styles.note}>{hoursNote}</dd>}
          </div>
        </dl>
      </div>
    </section>
  )
}
