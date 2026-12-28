import { Checklist } from '../components/Checklist.tsx'
import { Disclosure } from '../components/Disclosure.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { PriceList } from '../components/PriceList.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { alwaysNeeded, documentLists } from '../content/documents.ts'
import { fees } from '../content/fees.ts'
import { pageMeta } from '../content/pages.ts'
import { documentsPhoto } from '../content/photos.ts'
import { texts } from '../content/texts.ts'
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
      <PageHeader title={t('Dokumenty i opłaty')} lead={texts.documentsLead} />
      <div className="container with-side-nav">
        <SideNav items={sections} photo={documentsPhoto} />
        <div>
          <section id="dokumenty" className={`entry-group ${styles.always}`}>
            <h2>Potrzebne zawsze</h2>
            <Checklist items={alwaysNeeded} />
          </section>

          <section id="dokumenty-wedlug-sprawy" className="entry-group">
            <h2>Dokumenty według sprawy</h2>
            <p className="entry-summary">{t('Prosimy wybrać rodzaj sprawy, aby zobaczyć listę.')}</p>
            {documentLists.map((list) => (
              <Disclosure key={list.id} id={list.id} title={list.title}>
                <Checklist items={list.items} />
              </Disclosure>
            ))}
          </section>

          <section id="oplaty" className="entry-group">
            <h2>Opłaty</h2>
            {fees.intro && <p className="entry-summary">{fees.intro}</p>}

            <h3 className={styles.subheading}>Wynagrodzenie notariusza</h3>
            {fees.priceNote && <p className={styles.priceNote}>{fees.priceNote}</p>}
            <table className={styles.fees}>
              <thead className="visually-hidden">
                <tr>
                  <th scope="col">Czynność</th>
                  <th scope="col">Kwota</th>
                </tr>
              </thead>
              <tbody>
                {fees.table.map(({ service, prices }, index) => (
                  <tr key={index}>
                    <th scope="row">{service}</th>
                    <td>
                      <PriceList prices={prices} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {fees.parts.length > 0 && (
              <>
                <h3 className={styles.subheading}>{t('Z czego składa się koszt')}</h3>
                <dl className={styles.costs}>
                  {fees.parts.map((part, index) => (
                    <div key={index}>
                      <dt>{part.title}</dt>
                      <dd>{part.text}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
