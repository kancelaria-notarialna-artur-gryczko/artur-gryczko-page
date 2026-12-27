import { line, type Saved } from '../lib/saved.ts'
import data from './office.json' with { type: 'json' }

const saved: Saved<{
  phone: string
  secondPhone: string
  email: string
  deputy: string
  address: { street: string; city: string; position: string }
}> = data

type Phone = { label: string; href: string }

function phone(number: string | null | undefined): Phone | null {
  const label = line(number)
  const digits = label.replace(/[^\d+]/g, '').replace(/^00/, '+')
  if (!digits) return null
  return { label, href: `tel:${digits.startsWith('+') ? digits : `+48${digits}`}` }
}

function coordinates(position: string | null | undefined): { lat: number; lng: number } | null {
  const [lat, lng] = (position ?? '').split(',').map((part) => Number.parseFloat(part))
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null
}

const street = line(saved?.address?.street)
const city = line(saved?.address?.city)

export const office = {
  name: 'KANCELARIA NOTARIALNA W\u00a0OLECKU Artur Gryczko',
  officeName: 'KANCELARIA NOTARIALNA W\u00a0OLECKU',
  notaryTitle: 'NOTARIUSZ',
  notary: 'Artur Gryczko',
  deputy: line(saved?.deputy),
  street,
  city,
  region: 'woj. warmińsko-mazurskie',
  /** The main number, and the second one if there is any. */
  phone: phone(saved?.phone) ?? phone(saved?.secondPhone) ?? { label: '', href: '' },
  secondPhone: phone(saved?.phone) && phone(saved?.secondPhone),
  email: (saved?.email ?? '').trim(),
  chamber: 'Izba Notarialna w\u00a0Białymstoku',
  coordinates: coordinates(saved?.address?.position),
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    // Without the number of the unit, which Google Maps does not know.
    encodeURIComponent(`${street.replace(/\/.*/, '')}, ${city}`.replace(/\s/g, ' ')),
}
