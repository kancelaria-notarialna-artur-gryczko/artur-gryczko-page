import { Announcements } from '../components/Announcements.tsx'
import { AppLink } from '../components/AppLink.tsx'
import { Icon } from '../components/Icon.tsx'
import { Missing } from '../components/Missing.tsx'
import { NotaryName } from '../components/NotaryName.tsx'
import { Photo } from '../components/Photo.tsx'
import { Seal } from '../components/Seal.tsx'
import { SearchBox } from '../components/SearchBox.tsx'
import { office } from '../content/office.ts'
import { hoursNote, openingHours } from '../content/openingHours.ts'
import { pageMeta, paths } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './HomePage.module.css'

export function HomePage() {
  usePageMeta(pageMeta.home)

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div className={styles.intro}>
          <h1>
            <span className={styles.officeName}>{office.officeName}</span>{' '}
            <NotaryName className={styles.notary} />
          </h1>
          {texts.home.lead && <p className="lead">{texts.home.lead}</p>}
          <div className={styles.finder}>
            <SearchBox
              size="large"
              label={t('W czym możemy Państwu pomóc?')}
              placeholder="np. testament"
            />
            {texts.home.matters.length > 0 && (
              <ul className={styles.matters} aria-label="Najczęstsze sprawy">
                {texts.home.matters.map(({ label, to }, index) => (
                  <li key={index}>
                    <AppLink to={to}>{label}</AppLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Announcements />
        </div>
        <div className={styles.visual}>
          <Photo photo={photos.interior} eager className={styles.heroPhoto} />
          <div className={styles.seal}>
            <Seal />
          </div>
        </div>
      </section>

      <section className="container" aria-label="Dane kontaktowe">
        <dl className={styles.facts}>
          <div>
            <dt>Adres</dt>
            <dd>
              {office.street}, {office.city}
            </dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd>
              <a href={office.phone.href}>{office.phone.label}</a>
            </dd>
            {office.secondPhone && (
              <dd>
                <a href={office.secondPhone.href}>{office.secondPhone.label}</a>
              </dd>
            )}
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${office.email}`}>{office.email}</a>
            </dd>
          </div>
          <div>
            <dt>Godziny otwarcia</dt>
            {openingHours.map(({ shortDays, hours }) => (
              <dd key={shortDays}>
                {shortDays} {hours ?? <Missing />}
              </dd>
            ))}
          </div>
        </dl>
        {hoursNote && <p className={styles.hoursNote}>{hoursNote}</p>}
      </section>

      <section className={`container section ${styles.about}`}>
        <Photo photo={photos.portrait} className={`${styles.portrait} reveal`} />
        <div className="reveal">
          <h2>{t('O kancelarii')}</h2>
          {texts.home.aboutLead && <p className="lead">{texts.home.aboutLead}</p>}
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
            <div>
              <dt>Izba</dt>
              <dd>{office.chamber}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container section">
        <h2 className="reveal">Czynności notarialne</h2>
        <ul className={styles.services}>
          {serviceGroups.map((group) => (
            <li key={group.id} className="reveal">
              <AppLink to={`${paths.services}#${group.id}`}>
                <h3>{group.title}</h3>
                {group.summary && <p>{group.summary}</p>}
                <Icon name="arrow" size={26} />
              </AppLink>
            </li>
          ))}
        </ul>
      </section>

      {texts.home.steps.length > 0 && (
        <section className="container section">
          <h2 className="reveal">Jak przygotować się do wizyty</h2>
          <ol className={styles.steps}>
            {texts.home.steps.map((step, index) => (
              <li key={index} className="reveal">
                <h3>{step.title}</h3>
                {step.text.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </li>
            ))}
          </ol>
          <AppLink className="button quiet" to={`${paths.documents}#dokumenty`}>
            Sprawdź potrzebne dokumenty
          </AppLink>
        </section>
      )}

      <section className={`container section ${styles.visit}`}>
        <Photo photo={photos.town} className={styles.townPhoto} />
        <div className={`${styles.visitPanel} reveal`}>
          <h2>Zapraszamy do kancelarii</h2>
          <p>
            {office.street}
            <br />
            {office.city}
          </p>
          <div className={styles.actions}>
            <a className="button" href={office.phone.href}>
              <Icon name="phone" />
              {office.phone.label}
            </a>
            <AppLink className="button quiet" to={`${paths.contact}#dojazd`}>
              Zobacz dojazd
            </AppLink>
          </div>
        </div>
      </section>
    </>
  )
}
