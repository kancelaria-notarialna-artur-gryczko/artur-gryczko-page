import { office } from './office.ts'

const street = office.street.replace(/\s/g, ' ')

export const paths = {
  home: '/',
  contact: '/lokalizacja-i-kontakt',
  services: '/czynnosci-notarialne',
  documents: '/dokumenty-i-oplaty',
  news: '/aktualnosci',
  privacy: '/polityka-prywatnosci',
} as const

/** Address of a service or a group of services in the finder on the home page. */
export function matterLink(id: string): string {
  return `${paths.home}#${MATTER_PREFIX}${id}`
}

export const MATTER_PREFIX = 'sprawa-'

export type PageKey = keyof typeof paths

/** Browser tab titles and descriptions shown in search results. */
export const pageMeta: Record<PageKey, { title: string | null; description: string }> = {
  home: {
    title: null,
    description:
      `KANCELARIA NOTARIALNA W OLECKU Artur Gryczko, ${street}. Akty notarialne, sprawy spadkowe, pełnomocnictwa i poświadczenia.`,
  },
  contact: {
    title: 'Lokalizacja i kontakt',
    description:
      `Adres, telefon, e-mail, godziny otwarcia i dojazd do Kancelarii Notarialnej w Olecku, ${street}.`,
  },
  services: {
    title: 'Czynności notarialne',
    description:
      'Sprzedaż i darowizna nieruchomości, testamenty, sprawy spadkowe, umowy majątkowe, spółki, pełnomocnictwa i poświadczenia w Olecku.',
  },
  documents: {
    title: 'Dokumenty i opłaty',
    description:
      'Jakie dokumenty przygotować na wizytę u notariusza w Olecku i z czego składa się koszt czynności notarialnej.',
  },
  news: {
    title: 'Aktualności',
    description:
      'Bieżące informacje i ogłoszenia Kancelarii Notarialnej w Olecku: zmiany godzin otwarcia, dni wolne i komunikaty dla klientów.',
  },
  privacy: {
    title: 'Polityka prywatności',
    description:
      'Jakie dane osobowe przetwarza Kancelaria Notarialna w Olecku, w jakim celu i jak długo, oraz jakie prawa przysługują klientom.',
  },
}

export const navigation = [
  { to: paths.home, label: 'Kancelaria' },
  { to: paths.contact, label: 'Lokalizacja i\u00a0kontakt' },
  { to: paths.services, label: 'Czynności notarialne' },
  { to: paths.documents, label: 'Dokumenty i\u00a0opłaty' },
  { to: paths.news, label: 'Aktualności' },
]
