export const office = {
  name: 'KANCELARIA NOTARIALNA W\u00a0OLECKU Artur Gryczko',
  officeName: 'KANCELARIA NOTARIALNA W\u00a0OLECKU',
  notaryTitle: 'NOTARIUSZ',
  notary: 'Artur Gryczko',
  street: 'ul.\u00a01\u00a0Maja\u00a03/f',
  city: '19-400\u00a0Olecko',
  region: 'woj. warmińsko-mazurskie',
  phone: { label: '87\u00a0520\u00a019\u00a019', href: 'tel:+48875201919' },
  email: 'ag.notariusz1@wp.pl',
  chamber: 'Izba Notarialna w\u00a0Białymstoku',
  languages: 'polski',
  coordinates: { lat: 54.038461, lng: 22.507984 },
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('1 Maja 3, 19-400 Olecko'),
}

/** `null` renders a visible placeholder. */
export const openingHours: { day: string; hours: string | null }[] = [
  { day: 'Poniedziałek', hours: null },
  { day: 'Wtorek', hours: null },
  { day: 'Środa', hours: null },
  { day: 'Czwartek', hours: null },
  { day: 'Piątek', hours: null },
]
