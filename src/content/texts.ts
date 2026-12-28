import { entries, line, lines, type Saved } from '../lib/saved.ts'
import { documentsLink } from './documents.ts'
import { paths } from './pages.ts'
import { serviceWithDocuments } from './services.ts'
import data from './texts.json' with { type: 'json' }

const saved: Saved<{
  home: {
    lead: string
    matters: { label: string; documents: string }[]
    aboutLead: string
    about: string
    steps: { title: string; text: string }[]
    reminder: string
  }
  contact: { lead: string; directions: string }
  servicesLead: string
  documentsLead: string
  newsLead: string
}> = data

/** Texts of the pages that do not belong to any other file. Arrays hold paragraphs. */
export const texts = {
  home: {
    lead: line(saved?.home?.lead),
    /** The most common matters. Each opens the first service with the chosen list of documents. */
    matters: entries(saved?.home?.matters)
      .map(({ label, documents }) => {
        const service = serviceWithDocuments(documents)
        const to = service ? `${paths.services}#${service.id}` : (documentsLink(documents) ?? paths.documents)
        return { label: line(label), to }
      })
      .filter(({ label }) => label),
    aboutLead: line(saved?.home?.aboutLead),
    about: lines(saved?.home?.about),
    steps: entries(saved?.home?.steps)
      .map(({ title, text }) => ({ title: line(title), text: lines(text) }))
      .filter(({ title }) => title),
    reminder: line(saved?.home?.reminder),
  },
  contact: {
    lead: line(saved?.contact?.lead),
    directions: lines(saved?.contact?.directions),
  },
  servicesLead: line(saved?.servicesLead),
  documentsLead: line(saved?.documentsLead),
  newsLead: line(saved?.newsLead),
}
