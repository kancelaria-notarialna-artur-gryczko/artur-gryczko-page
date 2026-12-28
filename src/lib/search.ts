import { abbreviations } from '../content/abbreviations.ts'
import { announcementsOn } from '../content/announcements.ts'
import { documentLists, alwaysNeeded } from '../content/documents.ts'
import { fees } from '../content/fees.ts'
import { office } from '../content/office.ts'
import { navigation, paths } from '../content/pages.ts'
import { serviceGroups } from '../content/services.ts'
import { officeToday } from './day.ts'
import { fold } from './text.ts'

export type SearchResult = {
  title: string
  section: string
  to: string
}

type Entry = SearchResult & {
  titleWords: string[]
  keywordWords: string[]
  bodyWords: string[]
}

const IGNORED = new Set(['w', 'z', 'i', 'o', 'u', 'a', 'na', 'do', 'od', 'ze', 'we', 'za', 'po', 'jak', 'jaki', 'jaka', 'jakie', 'czy', 'lub', 'dla'])
const MAX_RESULTS = 6

function words(text: string): string[] {
  return fold(text).split(/[^a-z0-9]+/).filter(Boolean)
}

function entry(result: SearchResult, keywords = '', body = ''): Entry {
  return {
    ...result,
    titleWords: words(result.title),
    keywordWords: words(keywords),
    bodyWords: words(body),
  }
}

const entries: Entry[] = [
  ...navigation.map(({ to, label }) => entry({ title: label, section: 'Strona', to })),
  ...serviceGroups.flatMap((group) => [
    entry(
      { title: group.title, section: 'Czynności notarialne', to: `${paths.services}#${group.id}` },
      '',
      group.summary,
    ),
    ...group.services.map((service) =>
      entry(
        { title: service.title, section: group.title, to: `${paths.services}#${service.id}` },
        service.keywords,
        service.text.join(' '),
      ),
    ),
  ]),
  entry(
    { title: 'Dokumenty potrzebne zawsze', section: 'Dokumenty', to: `${paths.documents}#dokumenty` },
    'dowód paszport pesel',
    alwaysNeeded.join(' '),
  ),
  ...documentLists.map((list) =>
    entry(
      { title: list.title, section: 'Potrzebne dokumenty', to: `${paths.documents}#${list.id}` },
      `dokumenty ${list.keywords}`,
      list.items.join(' '),
    ),
  ),
  entry(
    { title: 'Opłaty notarialne', section: 'Opłaty', to: `${paths.documents}#oplaty` },
    'cennik cena koszt koszty ile kosztuje taksa stawki podatek vat pcc płatność',
    [...fees.parts.map((part) => `${part.title} ${part.text}`), ...fees.table.map((row) => row.service)].join(' '),
  ),
  entry(
    { title: 'Telefon i\u00a0e-mail', section: 'Kontakt', to: `${paths.contact}#kontakt` },
    'numer zadzwonić telefon mail poczta umówić wizyta termin spotkanie',
    `${office.phone.label} ${office.secondPhone?.label ?? ''} ${office.email}`,
  ),
  entry(
    { title: 'Godziny otwarcia', section: 'Kontakt', to: `${paths.contact}#godziny` },
    'czynne otwarte kiedy dni poniedziałek wtorek środa czwartek piątek sobota',
  ),
  entry(
    { title: 'Adres, mapa i\u00a0dojazd', section: 'Kontakt', to: `${paths.contact}#dojazd` },
    'adres ulica gdzie lokalizacja parking samochód siedziba',
    `${office.street} ${office.city}`,
  ),
  ...announcementsOn(officeToday()).map(({ id, title, plain }) =>
    entry({ title, section: 'Aktualności', to: `${paths.news}#${id}` }, 'ogłoszenie ogłoszenia komunikat', plain),
  ),
  entry(
    { title: 'Polityka prywatności', section: 'Strona', to: paths.privacy },
    'rodo dane osobowe cookies ciasteczka prywatność administrator',
  ),
]

function sharedPrefix(a: string, b: string): number {
  let length = 0
  while (length < a.length && a[length] === b[length]) length++
  return length
}

/** Rates from 0 to 1 how well a typed word fits, allowing for Polish endings ("testamentu" finds "testament"). */
function matchQuality(token: string, candidates: string[]): number {
  if (candidates.includes(token)) return 1
  if (candidates.some((word) => word.startsWith(token))) return 0.85
  if (token.length < 5) return 0

  const required = Math.max(4, token.length - 2)
  const closeness = candidates.map((word) => {
    const shared = sharedPrefix(token, word)
    return shared >= required ? shared / Math.max(token.length, word.length) : 0
  })
  return 0.8 * Math.max(0, ...closeness)
}

const fullNames = new Map(Object.entries(abbreviations).map(([short, full]) => [words(short).join(''), words(full)]))
const longestShortcut = Math.max(...[...fullNames.keys()].map((short) => short.length))

/** Replaces shortcuts with the words they stand for, also when typed in pieces ("A.P.D.", "sp. z o.o."). */
function expandShortcuts([...typed]: string[]): string[] {
  const result: string[] = []
  while (typed.length > 0) {
    let count = Math.min(longestShortcut, typed.length)
    while (count > 1 && !fullNames.has(typed.slice(0, count).join(''))) count--
    const taken = typed.splice(0, count)
    result.push(...(fullNames.get(taken.join('')) ?? taken))
  }
  return result
}

export function queryTokens(query: string): string[] {
  const all = expandShortcuts(words(query))
  const meaningful = all.filter((token) => !IGNORED.has(token))
  return meaningful.length > 0 ? meaningful : all
}

export function search(query: string): SearchResult[] {
  const tokens = queryTokens(query)
  if (tokens.length === 0) return []

  const scored = entries.map((item) => {
    const scores = tokens.map((token) => {
      const fields = [
        10 * matchQuality(token, item.titleWords),
        6 * matchQuality(token, item.keywordWords),
        3 * matchQuality(token, item.bodyWords),
      ]
      // The best field decides, the others break ties.
      return Math.max(...fields) + 0.3 * fields.reduce((sum, field) => sum + field, 0)
    })
    return {
      item,
      matched: scores.filter((score) => score > 0).length,
      score: scores.reduce((sum, score) => sum + score, 0),
    }
  })

  // Shows only the entries that match the most words, so extra words never empty the list.
  const mostMatched = Math.max(...scored.map(({ matched }) => matched))
  if (mostMatched === 0) return []

  return scored
    .filter(({ matched }) => matched === mostMatched)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map(({ item: { title, section, to } }) => ({ title, section, to }))
}
