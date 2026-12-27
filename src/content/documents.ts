import { entries, idMaker, line, lines, type Saved } from '../lib/saved.ts'
import always from './documents-always.json' with { type: 'json' }
import data from './documents.json' with { type: 'json' }
import { paths } from './pages.ts'

const savedAlways: Saved<{ items: string }> = always
// `id` ties a list to the entries that link to it, also after its title changes.
const saved: Saved<{ id: string; title: string; items: string; keywords: string }[]> = data

export type DocumentList = {
  id: string
  title: string
  items: string[]
  /** Extra words people may type in the search. */
  keywords: string
}

/** One item per line, with or without a dash or another bullet in front of it. */
function checklist(text: string | null | undefined): string[] {
  return lines(text?.replace(/^[^\S\n]*[-–—•·*][^\S\n]*/gm, ''))
}

export const alwaysNeeded: string[] = checklist(savedAlways?.items)

const linkId = idMaker('dokumenty-')
const lists = entries(saved)
  .map(({ id, title, items, keywords }) => ({
    savedId: id,
    title: line(title),
    items: checklist(items),
    keywords: keywords ?? '',
  }))
  .filter(({ title }) => title)
  .map((list) => ({ ...list, id: linkId(list.title) }))

export const documentLists: DocumentList[] = lists

/** The list of documents with this saved id, or `null` if it no longer exists. */
export function documentList(savedId: string | null | undefined): DocumentList | null {
  return (savedId && lists.find((list) => list.savedId === savedId)) || null
}

/** Address of the list of documents with this saved id, or `null` if the list no longer exists. */
export function documentsLink(savedId: string | null | undefined): string | null {
  const list = documentList(savedId)
  return list && `${paths.documents}#${list.id}`
}
