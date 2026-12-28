import { Announcements } from '../components/Announcements.tsx'
import { AppLink } from '../components/AppLink.tsx'
import { ChamberLogo } from '../components/ChamberLogo.tsx'
import { Icon } from '../components/Icon.tsx'
import { NotaryName } from '../components/NotaryName.tsx'
import { OpeningHours } from '../components/OpeningHours.tsx'
import { Photo } from '../components/Photo.tsx'
import { SearchBox } from '../components/SearchBox.tsx'
import { office } from '../content/office.ts'
import { hoursNote } from '../content/openingHours.ts'
import { pageMeta, paths } from '../content/pages.ts'
import { heroPhoto, interiorPhoto } from '../content/photos.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './HomePage.module.css'

export function HomePage() {
  usePageMeta(pageMeta.home)

  return (
    <>
      <section className={styles.hero}>
        <Photo photo={heroPhoto} className={styles.heroPhoto} topSizes="(max-width: 1240px) 100vw, 64vw" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.intro}>
            <h1>
              <span className={styles.officeName}>{office.officeName}</span>{' '}
              <NotaryName className={styles.notary} />
            </h1>
            {texts.home.lead && <p className="lead">{texts.home.lead}</p>}
            <div className={styles.actions}>
              <a className="button" href={office.phone.href}>
                <Icon name="phone" />
                {office.phone.label}
              </a>
              <a className="button quiet" href={`mailto:${office.email}`}>
                Napisz e-mail
              </a>
            </div>
            {texts.home.matters.length > 0 && (
              <div className={styles.matters}>
                <h2>Najczęstsze sprawy</h2>
                <ul>
                  {texts.home.matters.map(({ label, to }, index) => (
                    <li key={index}>
                      <AppLink to={to}>{label}</AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Announcements />
          </div>
        </div>
      </section>

      <section className={styles.factsBand} aria-label="Dane kontaktowe">
        <dl className={`container ${styles.facts}`}>
          <div>
            <dt>Adres</dt>
            <dd>
              {office.street}
              <br />
              {office.city}
            </dd>
            <dd>
              <AppLink to={`${paths.contact}#dojazd`}>Zobacz dojazd</AppLink>
            </dd>
          </div>
          <div>
            <dt>{t('Telefon i e-mail')}</dt>
            <dd>
              <a href={office.phone.href}>{office.phone.label}</a>
            </dd>
            {office.secondPhone && (
              <dd>
                <a href={office.secondPhone.href}>{office.secondPhone.label}</a>
              </dd>
            )}
            <dd>
              <a href={`mailto:${office.email}`}>{office.email}</a>
            </dd>
          </div>
          <div>
            <dt>Godziny otwarcia</dt>
            <dd>
              <OpeningHours />
            </dd>
          </div>
          {hoursNote && <p className={styles.hoursNote}>{hoursNote}</p>}
        </dl>
      </section>

      <section className={styles.areas}>
        <div className="container">
          <div className={styles.areasTop}>
            <h2>{t('W czym możemy Państwu pomóc?')}</h2>
            <SearchBox size="large" label="Szukaj czynności lub dokumentów" placeholder="Szukaj, np. testament" />
          </div>
          <ul className={styles.areaList}>
            {serviceGroups.map(({ id, title }) => (
              <li key={id}>
                <AppLink to={`${paths.services}#${id}`}>
                  {title}
                  <Icon name="arrow" size={18} />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {texts.home.steps.length > 0 && (
        <section className={`container section ${styles.visit}`}>
          <div className={styles.visitIntro}>
            <h2>Jak przygotować się do wizyty</h2>
            {texts.home.reminder && <p className={styles.reminder}>{texts.home.reminder}</p>}
          </div>
          <ol className={styles.steps}>
            {texts.home.steps.map((step, index) => (
              <li key={index}>
                <h3>{step.title}</h3>
                {step.text.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className={`container section ${styles.about}`}>
        <div className={styles.aboutSide}>
          <h2>{t('O kancelarii')}</h2>
          <Photo photo={interiorPhoto} className={styles.interior} />
        </div>
        <div>
          {texts.home.aboutLead && <p className={styles.aboutLead}>{texts.home.aboutLead}</p>}
          {texts.home.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <dl className={styles.details}>
            <div>
              <dt>Notariusz</dt>
              <dd>{office.notary}</dd>
            </div>
            {office.deputy && (
              <div>
                <dt>Zastępca notarialny</dt>
                <dd>{office.deputy}</dd>
              </div>
            )}
            <div className={styles.chamber}>
              <dt>Izba</dt>
              <dd>
                <ChamberLogo />
                {office.chamber}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
