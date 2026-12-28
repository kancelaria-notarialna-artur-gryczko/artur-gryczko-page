import { Disclosure } from '../components/Disclosure.tsx'
import { MatterDetails } from '../components/MatterDetails.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { SideNav } from '../components/SideNav.tsx'
import { pageMeta } from '../content/pages.ts'
import { servicesPhoto } from '../content/photos.ts'
import { serviceGroups } from '../content/services.ts'
import { texts } from '../content/texts.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'

export function ServicesPage() {
  usePageMeta(pageMeta.services)

  return (
    <>
      <PageHeader title="Czynności notarialne" lead={texts.servicesLead} />
      <div className="container with-side-nav">
        <SideNav items={serviceGroups} photo={servicesPhoto} />
        <div>
          {serviceGroups.map((group) => (
            <section key={group.id} id={group.id} className="entry-group">
              <h2>{group.title}</h2>
              {group.summary && <p className="entry-summary">{group.summary}</p>}
              {group.services.map((service) => (
                <Disclosure
                  key={service.id}
                  id={service.id}
                  title={service.title}
                  intro={service.text}
                  more={t('Dokumenty i opłata')}
                >
                  <MatterDetails service={service} />
                </Disclosure>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
