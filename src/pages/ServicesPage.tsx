import { AppLink } from '../components/AppLink.tsx'
import { Disclosure } from '../components/Disclosure.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { pageMeta, paths } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'

export function ServicesPage() {
  usePageMeta(pageMeta.services)

  return (
    <>
      <PageHeader
        title="Czynności notarialne"
        lead={t('Najczęstsze sprawy załatwiane w kancelarii. Jeżeli jakiejś brakuje na liście, prosimy o telefon.')}
      />
      <div className="container with-side-nav">
        <SideNav items={serviceGroups} />
        <div>
          {serviceGroups.map((group) => (
            <section key={group.id} id={group.id} className="entry-group">
              <h2>{group.title}</h2>
              <p className="entry-summary">{group.summary}</p>
              {group.services.map((service) => (
                <Disclosure key={service.id} id={service.id} title={service.title}>
                  <p>{service.text}</p>
                  {service.documentsId && (
                    <p>
                      <AppLink to={`${paths.documents}#${service.documentsId}`}>Potrzebne dokumenty</AppLink>
                    </p>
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
