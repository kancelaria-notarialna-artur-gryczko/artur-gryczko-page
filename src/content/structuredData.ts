import { office } from './office.ts'
import { dailyHours } from './openingHours.ts'
import { site } from './site.ts'

const officialName = 'Kancelaria Notarialna w Olecku Artur Gryczko'

const plain = (text: string) => text.replace(/\s/g, ' ')

/** "OLECKO" becomes "Olecko". */
const properName = (text: string) =>
  text.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, before: string, letter: string) => before + letter.toUpperCase())

function address() {
  const [, postalCode, town = office.city] = plain(office.city).match(/^(\d{2}-\d{3}) (.+)$/) ?? []
  return {
    '@type': 'PostalAddress',
    streetAddress: plain(office.street),
    postalCode,
    addressLocality: properName(town),
    addressCountry: 'PL',
  }
}

/** Leaves out days whose hours are not times, for example "nieczynne". */
function hours() {
  return dailyHours.flatMap(({ key, hours }) =>
    [...(hours ?? '').matchAll(/(\d{1,2}[:.]\d{2})\s*[–-]\s*(\d{1,2}[:.]\d{2})/g)].map((match) => {
      const [opens, closes] = match.slice(1).map((time) => time.replace('.', ':').padStart(5, '0'))
      const dayOfWeek = key[0].toUpperCase() + key.slice(1)
      return { '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes }
    }),
  )
}

function script(data: object): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n  `
}

/** The name that Google shows above the title of a result. It reads it only from the home page. */
export function siteData(): string {
  return script({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `Notariusz ${office.notary}`,
    alternateName: officialName,
    url: `${site.url}/`,
  })
}

/** The office in the form that search engines read (https://schema.org/Notary). Visitors do not see it. */
export function officeData(): string {
  const { phone, email, coordinates } = office
  return script({
    '@context': 'https://schema.org',
    '@type': 'Notary',
    '@id': `${site.url}/#kancelaria`,
    name: officialName,
    url: `${site.url}/`,
    telephone: phone.href.replace('tel:', '') || undefined,
    email: email || undefined,
    address: address(),
    geo: coordinates
      ? { '@type': 'GeoCoordinates', latitude: coordinates.lat, longitude: coordinates.lng }
      : undefined,
    openingHoursSpecification: hours(),
  })
}
