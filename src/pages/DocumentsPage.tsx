import { Disclosure } from '../components/Disclosure.tsx'
import { Missing } from '../components/Missing.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { alwaysNeeded, documentLists } from '../content/documents.ts'
import { costParts, feeTable } from '../content/fees.ts'
import { office } from '../content/office.ts'
import { pageMeta } from '../content/pages.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './DocumentsPage.module.css'

const sections = [
  { id: 'dokumenty', title: 'Potrzebne zawsze' },
  { id: 'dokumenty-wedlug-sprawy', title: 'Dokumenty według sprawy' },
  { id: 'oplaty', title: 'Opłaty' },
]

export function DocumentsPage() {
  usePageMeta(pageMeta.documents)

  return (
    <>
      <PageHeader
        title={t('Dokumenty i opłaty')}
        lead={t('Co przygotować przed wizytą i z czego składa się koszt. Listy są orientacyjne, ostateczną potwierdza kancelaria.')}
      />
      <div className="container with-side-nav">
        <SideNav items={sections} />
        <div>
          <section id="dokumenty" className={`entry-group ${styles.always}`}>
            <h2>Potrzebne zawsze</h2>
            <ul className="checklist">
              {alwaysNeeded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section id="dokumenty-wedlug-sprawy" className="entry-group">
            <h2>Dokumenty według sprawy</h2>
            <p className="entry-summary">{t('Prosimy wybrać rodzaj sprawy, aby zobaczyć listę.')}</p>
            {documentLists.map((list) => (
              <Disclosure key={list.id} id={list.id} title={list.title}>
                <ul className="checklist">
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Disclosure>
            ))}
          </section>

          <section id="oplaty" className="entry-group">
            <h2>Opłaty</h2>
            <p className="entry-summary">
              {t('Koszt zależy od rodzaju czynności i wartości jej przedmiotu. Dokładną kwotę podajemy przed podpisaniem aktu, także telefonicznie:')}{' '}
              <a href={office.phone.href}>{office.phone.label}</a>.
            </p>

            <h3 className={styles.subheading}>{t('Z czego składa się koszt')}</h3>
            <dl className={styles.costs}>
              {costParts.map((part) => (
                <div key={part.title}>
                  <dt>{part.title}</dt>
                  <dd>{part.text}</dd>
                </div>
              ))}
            </dl>

            <h3 className={styles.subheading}>Wynagrodzenie notariusza</h3>
            <table className={styles.fees}>
              <thead>
                <tr>
                  <th scope="col">Czynność</th>
                  <th scope="col">Kwota</th>
                </tr>
              </thead>
              <tbody>
                {feeTable.map((row) => (
                  <tr key={row.service}>
                    <th scope="row">{row.service}</th>
                    <td>{row.price ?? <Missing />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </>
  )
}
