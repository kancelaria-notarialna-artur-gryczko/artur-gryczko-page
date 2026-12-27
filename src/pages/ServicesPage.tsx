import { AppLink } from '../components/AppLink.tsx'
import { Checklist } from '../components/Checklist.tsx'
import { Disclosure } from '../components/Disclosure.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { PriceList } from '../components/PriceList.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { pageMeta, paths } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'
import styles from './ServicesPage.module.css'

export function ServicesPage() {
  usePageMeta(pageMeta.services)

  return (
    <>
      <PageHeader title="Czynności notarialne" lead={texts.servicesLead} />
      <div className="container with-side-nav">
        <SideNav items={serviceGroups} />
        <div>
          {serviceGroups.map((group) => (
            <section key={group.id} id={group.id} className="entry-group">
              <h2>{group.title}</h2>
              {group.summary && <p className="entry-summary">{group.summary}</p>}
              {group.services.map(({ id, title, text, documents, prices }) => (
                <Disclosure key={id} id={id} title={title} intro={text} more={t('Dokumenty i opłata')}>
                  {(documents || prices.length > 0) && (
                    <div className={styles.details}>
                      {documents && (
                        <div>
                          <h4>{t('Dokumenty do tej sprawy')}</h4>
                          <Checklist items={documents.items} />
                          <p>
                            <AppLink to={`${paths.documents}#dokumenty`}>{t('Zobacz też, co jest potrzebne zawsze')}</AppLink>
                          </p>
                        </div>
                      )}
                      {prices.length > 0 && (
                        <div>
                          <h4>Wynagrodzenie notariusza</h4>
                          <PriceList prices={prices} withNote />
                        </div>
                      )}
                    </div>
                  )}
                </Disclosure>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
