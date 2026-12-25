import { entries, line, lines, type Saved } from '../lib/saved.ts'
import { documentsLink } from './documents.ts'
import { paths } from './pages.ts'
import data from './texts.json' with { type: 'json' }

const saved: Saved<{
  home: {
    lead: string
    matters: { label: string; documents: string }[]
    aboutLead: string
    about: string
    steps: { title: string; text: string }[]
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
    /** Links to the documents for the most common matters. */
    matters: entries(saved?.home?.matters)
      .map(({ label, documents }) => ({ label: line(label), to: documentsLink(documents) ?? paths.documents }))
      .filter(({ label }) => label),
    aboutLead: line(saved?.home?.aboutLead),
    about: lines(saved?.home?.about),
    steps: entries(saved?.home?.steps)
      .map(({ title, text }) => ({ title: line(title), text: lines(text) }))
      .filter(({ title }) => title),
  },
  contact: {
    lead: line(saved?.contact?.lead),
    directions: lines(saved?.contact?.directions),
  },
  servicesLead: line(saved?.servicesLead),
  documentsLead: line(saved?.documentsLead),
  newsLead: line(saved?.newsLead),
}
