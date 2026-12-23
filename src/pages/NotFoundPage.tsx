import { AppLink } from '../components/AppLink.tsx'
import { PageHeader } from '../components/PageHeader.tsx'
import { paths } from '../content/pages.ts'
import { t } from '../lib/text.ts'
import { usePageMeta } from '../lib/usePageMeta.ts'

const notFoundMeta = { title: 'Nie znaleziono strony', description: 'Nie znaleziono strony.' }

export function NotFoundPage() {
  usePageMeta(notFoundMeta)

  return (
    <>
      <PageHeader
        title="Nie ma takiej strony"
        lead={t('Adres mógł się zmienić. Szukaną informację można znaleźć przez wyszukiwarkę u góry albo od strony kancelarii.')}
      />
      <div className="container">
        <AppLink className="button" to={paths.home}>
          Przejdź do strony kancelarii
        </AppLink>
      </div>
    </>
  )
}
