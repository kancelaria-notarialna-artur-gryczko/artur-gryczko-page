import { Missing } from '../components/Missing.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { office } from '../content/office.ts'
import { pageMeta } from '../content/pages.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './PrivacyPage.module.css'

const sections = [
  { id: 'administrator', title: 'Administrator danych' },
  { id: 'cele', title: t('Cele i podstawy prawne') },
  { id: 'odbiorcy', title: 'Odbiorcy danych' },
  { id: 'okres', title: 'Okres przechowywania' },
  { id: 'prawa', title: 'Państwa prawa' },
  { id: 'obowiazek', title: t('Czy trzeba podać dane') },
  { id: 'strona', title: 'Ta strona internetowa' },
]

const purposes = [
  {
    title: 'Czynności notarialne',
    text: 'Dane stron i innych osób wymienionych w dokumentach są potrzebne do przygotowania i dokonania czynności oraz do wykonania związanych z nią obowiązków, na przykład podatkowych i wieczystoksięgowych. Podstawa: art. 6 ust. 1 lit. c i e RODO w związku z Prawem o notariacie.',
  },
  {
    title: 'Przeciwdziałanie praniu pieniędzy',
    text: 'Przy niektórych aktach notarialnych, na przykład przeniesieniu własności nieruchomości, przepisy wymagają ustalenia i sprawdzenia tożsamości klienta. Podstawa: art. 6 ust. 1 lit. c RODO w związku z ustawą o przeciwdziałaniu praniu pieniędzy oraz finansowaniu terroryzmu.',
  },
  {
    title: 'Kontakt i umawianie wizyt',
    text: 'Dane z rozmów telefonicznych i wiadomości e-mail służą do udzielenia odpowiedzi i ustalenia szczegółów wizyty. Podstawa: art. 6 ust. 1 lit. b RODO, a w pozostałych sprawach lit. f, czyli prawnie uzasadniony interes polegający na prowadzeniu korespondencji.',
  },
  {
    title: 'Rozliczenia',
    text: 'Dane z rachunków i faktur są przetwarzane w celu prowadzenia księgowości. Podstawa: art. 6 ust. 1 lit. c RODO w związku z przepisami podatkowymi.',
  },
]

const recipients = [
  'sądy, w tym sądy prowadzące księgi wieczyste',
  'organy podatkowe i Generalny Inspektor Informacji Finansowej',
  'Krajowa Rada Notarialna w zakresie prowadzonych przez nią rejestrów',
  'inne organy, jeżeli wymagają tego przepisy',
  'firmy obsługujące kancelarię, na przykład w zakresie poczty elektronicznej, informatyki i księgowości',
]

const rights = [
  'dostępu do danych i otrzymania ich kopii',
  'sprostowania danych nieprawidłowych lub niekompletnych',
  'usunięcia danych lub ograniczenia ich przetwarzania',
  'sprzeciwu wobec przetwarzania opartego na art. 6 ust. 1 lit. e lub f RODO',
  'przeniesienia danych przetwarzanych automatycznie na podstawie art. 6 ust. 1 lit. b RODO',
]

/** Draft text. The notary has to review and approve it, including the placeholders. */
export function PrivacyPage() {
  usePageMeta(pageMeta.privacy)

  return (
    <>
      <PageHeader
        title="Polityka prywatności"
        lead={t('Jakie dane osobowe przetwarza kancelaria, w jakim celu i jak długo, oraz jakie prawa Państwu przysługują.')}
      />
      <div className="container with-side-nav">
        <SideNav items={sections} />
        <div className={styles.text}>
          <p>
            <Missing>Projekt do sprawdzenia i zatwierdzenia przez notariusza</Missing>
          </p>

          <section id="administrator" className="entry-group">
            <h2>Administrator danych</h2>
            <p>
              {t('Administratorem danych osobowych jest notariusz Artur Gryczko, prowadzący Kancelarię Notarialną w Olecku,')}{' '}
              {office.street}, {office.city}.
            </p>
            <p>
              {t('W sprawach dotyczących danych osobowych można napisać na adres')}{' '}
              <a href={`mailto:${office.email}`}>{office.email}</a> {t('lub zadzwonić pod numer')}{' '}
              <a href={office.phone.href}>{office.phone.label}</a>.
            </p>
            <p>
              <Missing>Dane inspektora ochrony danych, jeżeli został wyznaczony</Missing>
            </p>
          </section>

          <section id="cele" className="entry-group">
            <h2>{t('Cele i podstawy prawne')}</h2>
            <p>{t('RODO to rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 o ochronie danych osobowych.')}</p>
            <dl className={styles.purposes}>
              {purposes.map(({ title, text }) => (
                <div key={title}>
                  <dt>{t(title)}</dt>
                  <dd>{t(text)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="odbiorcy" className="entry-group">
            <h2>Odbiorcy danych</h2>
            <p>{t('Dane mogą otrzymać tylko podmioty, którym trzeba je przekazać na podstawie przepisów lub które pomagają prowadzić kancelarię:')}</p>
            <ul className="checklist">
              {recipients.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          </section>

          <section id="okres" className="entry-group">
            <h2>Okres przechowywania</h2>
            <ul className="checklist">
              <li>
                {t('Dokumenty czynności notarialnych: 10 lat od sporządzenia. Potem trafiają do archiwum ksiąg wieczystych właściwego sądu rejonowego (art. 90 Prawa o notariacie).')}
              </li>
              <li>
                {t('Dane zebrane na podstawie przepisów o przeciwdziałaniu praniu pieniędzy: co do zasady 5 lat od przeprowadzenia transakcji lub zakończenia stosunków gospodarczych (art. 49 ustawy).')}
              </li>
              <li>{t('Dokumenty księgowe: przez okres wymagany przepisami podatkowymi.')}</li>
              <li>
                Korespondencja: <Missing>okres do ustalenia przez kancelarię</Missing>
              </li>
            </ul>
          </section>

          <section id="prawa" className="entry-group">
            <h2>Państwa prawa</h2>
            <p>{t('Mają Państwo prawo do:')}</p>
            <ul className="checklist">
              {rights.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
            <p>
              {t('Przepisy mogą ograniczać te prawa. Na przykład danych zawartych w akcie notarialnym co do zasady nie można usunąć na wniosek, a notariusza obowiązuje tajemnica zawodowa (art. 18 Prawa o notariacie).')}
            </p>
            <p>
              {t('Mogą Państwo także złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych,')} ul.&nbsp;Stanisława
              Moniuszki&nbsp;1A, 00-014&nbsp;Warszawa,{' '}
              <a href="https://uodo.gov.pl/" target="_blank" rel="noreferrer">
                uodo.gov.pl
              </a>
              .
            </p>
          </section>

          <section id="obowiazek" className="entry-group">
            <h2>{t('Czy trzeba podać dane')}</h2>
            <p>
              {t('Podanie danych potrzebnych do czynności notarialnej jest wymagane przez przepisy. Bez nich notariusz nie może jej dokonać. W telefonach i wiadomościach podanie danych jest dobrowolne, ale może być konieczne, aby udzielić odpowiedzi.')}
            </p>
            <p>{t('Dane nie służą do zautomatyzowanego podejmowania decyzji ani do profilowania.')}</p>
          </section>

          <section id="strona" className="entry-group">
            <h2>Ta strona internetowa</h2>
            <p>
              {t('Strona nie używa narzędzi analitycznych ani reklamowych i sama nie zapisuje plików cookie. Hasła wpisane w wyszukiwarkę nie są nigdzie wysyłane. Wybór jasnego lub ciemnego motywu jest zapisywany tylko w Państwa przeglądarce.')}
            </p>
            <ul className="checklist">
              <li>
                {t('Strona działa na serwerach GitHub Pages. GitHub zapisuje adres IP odwiedzających ze względów bezpieczeństwa. Dane mogą trafić do Stanów Zjednoczonych, a GitHub uczestniczy w programie Data Privacy Framework (UE i USA). Podstawa: art. 6 ust. 1 lit. f RODO, czyli zapewnienie działania i bezpieczeństwa strony.')}{' '}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('Zasady prywatności GitHub')}
                </a>
              </li>
              <li>
                {t('Mapa pochodzi z serwisu OpenStreetMap i wczytuje się dopiero po kliknięciu „Pokaż mapę”. Wtedy serwis otrzymuje Państwa adres IP.')}{' '}
                <a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noreferrer">
                  {t('Zasady prywatności OpenStreetMap')}
                </a>
              </li>
              <li>{t('Przycisk „Wyznacz trasę” otwiera Mapy Google, gdzie obowiązują zasady Google.')}</li>
            </ul>
            <p>
              Ostatnia aktualizacja: <Missing>data zatwierdzenia</Missing>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
