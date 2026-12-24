import { Announcements } from '../components/Announcements.tsx'
import { AppLink } from '../components/AppLink.tsx'
import { Icon } from '../components/Icon.tsx'
import { Missing } from '../components/Missing.tsx'
import { NotaryName } from '../components/NotaryName.tsx'
import { Photo } from '../components/Photo.tsx'
import { Seal } from '../components/Seal.tsx'
import { SearchBox } from '../components/SearchBox.tsx'
import { office } from '../content/office.ts'
import { longerHours, openingHours } from '../content/openingHours.ts'
import { pageMeta, paths } from '../content/pages.ts'
import { photos } from '../content/photos.ts'
import { serviceGroups } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './HomePage.module.css'

const commonMatters = [
  { label: t('Sprzedaż mieszkania i nieruchomości gruntowej'), to: `${paths.documents}#dokumenty-sprzedaz` },
  { label: 'Darowizna', to: `${paths.documents}#dokumenty-darowizna` },
  { label: 'Spadek, sukcesja majątku', to: `${paths.documents}#dokumenty-spadek` },
  { label: 'Pełnomocnictwo', to: `${paths.documents}#dokumenty-pelnomocnictwo` },
]

const visitSteps = [
  {
    title: 'Kontakt z kancelarią',
    text: [
      t('Prosimy zadzwonić lub napisać i krótko opisać sprawę. Ustalimy, w jaki sposób możemy Państwu najlepiej pomóc, jaka czynność notarialna będzie optymalna. Wskażemy niezbędne dokumenty potrzebne do przygotowania i podpisania w dogodnym dla Państwa terminie aktu notarialnego. Czynności poświadczeniowe dostępne są „od ręki”.'),
    ],
  },
  {
    title: 'Zebranie dokumentów',
    text: [
      t('Lista wymaganych dokumentów zależy od rodzaju czynności. Skany lub kopie warto jest dostarczyć nam wcześniej lub przesłać elektronicznie w bezpieczny sposób, aby projekt aktu był gotowy na czas.'),
    ],
  },
  {
    title: 'Podpisanie aktu',
    text: [
      t('Notariusz lub Zastępca Notarialny w razie konieczności wstępnie omówi z Państwem sprawę. Również podczas dokonywania czynności notarialnej przekażemy Państwu wszelkie przydatne informacje i udzielimy niezbędnych wyjaśnień zarówno co do treści samej czynności prawnej, jak i jej skutków. Odpowiemy na Państwa pytania, wskażemy optymalną drogę załatwienia sprawy. Podczas odczytania aktu notarialnego Notariusz upewni się co do woli stron i zadba o ważność czynności, weryfikując stan prawny przedmiotu umowy i brak wad oświadczeń woli.'),
      t('Prosimy pamiętać o zabraniu dokumentu tożsamości. Jeżeli numer PESEL jest zastrzeżony, przed wizytą należy cofnąć zastrzeżenie.'),
    ],
  },
]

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
          <p className="lead">
            {t('Akty notarialne, sprawy spadkowe, pełnomocnictwa i poświadczenia dla mieszkańców Olecka i okolic.')}
          </p>
          <div className={styles.finder}>
            <SearchBox
              size="large"
              label={t('W czym możemy Państwu pomóc?')}
              placeholder="np. testament"
            />
            <ul className={styles.matters} aria-label="Najczęstsze sprawy">
              {commonMatters.map(({ label, to }) => (
                <li key={label}>
                  <AppLink to={to}>{label}</AppLink>
                </li>
              ))}
            </ul>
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
            <dd>
              <a href={office.mobile.href}>{office.mobile.label}</a>
            </dd>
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
        <p className={styles.longerHours}>{longerHours}</p>
      </section>

      <section className={`container section ${styles.about}`}>
        <Photo photo={photos.portrait} className={`${styles.portrait} reveal`} />
        <div className="reveal">
          <h2>{t('O kancelarii')}</h2>
          <p className="lead">
            {t('Notariusz jest osobą zaufania publicznego. Dba o to, by czynność była zgodna z prawem, a każda ze stron rozumiała jej skutki.')}
          </p>
          <p>
            {t('Jesteśmy do Państwa dyspozycji, aby przeprowadzić rzetelnie i sprawnie czynność notarialną adekwatną w Państwa sprawie. Udzielimy pomocy i wsparcia w załatwieniu formalności, zadbamy o poufność i bezpieczeństwo transakcji, aby każda Państwa czynność była zgodna z prawem.')}
          </p>
          <dl className={styles.details}>
            <div>
              <dt>Notariusz</dt>
              <dd>{office.notary}</dd>
            </div>
            <div>
              <dt>Zastępca notarialny</dt>
              <dd>{office.deputy}</dd>
            </div>
            <div>
              <dt>Izba</dt>
              <dd>{office.chamber}</dd>
            </div>
            <div>
              <dt>Język obsługi</dt>
              <dd>{office.languages}</dd>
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
                <p>{group.summary}</p>
                <Icon name="arrow" size={26} />
              </AppLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section">
        <h2 className="reveal">Jak przygotować się do wizyty</h2>
        <ol className={styles.steps}>
          {visitSteps.map((step) => (
            <li key={step.title} className="reveal">
              <h3>{t(step.title)}</h3>
              {step.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </li>
          ))}
        </ol>
        <AppLink className="button quiet" to={`${paths.documents}#dokumenty`}>
          Sprawdź potrzebne dokumenty
        </AppLink>
      </section>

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
