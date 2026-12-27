/**
 * Outlines of the logo, drawn on a canvas from -100 to 100: a scale that rests on an Ionic column,
 * inside a double border. The beam is drawn around the point it turns on, a pan around the point it
 * hangs from.
 */
export type SealShapes = {
  /** Radius and width of the lines of the border. */
  rings: [radius: number, width: number][]
  /** Everything that stands still. */
  stand: string
  /** Fine lines of the capital and the base of the column. */
  details?: { d: string; width: number }[]
  knob: { cy: number; r: number }
  beam: string
  /** Height of the point the beam turns on, and half of its length. */
  pivot: number
  arm: number
  cords: { d: string; width: number }
  bowl: string
}

const volute = 'H12.4C17.4 -19.4 19.6 -15.8 18.6 -12.4C17.4 -8.6 11.8 -8.8 11.6 -12.4C11.5 -14.8 14.6 -15.6 15.3 -13.4'
const mirroredVolute =
  'H-12.4C-17.4 -19.4 -19.6 -15.8 -18.6 -12.4C-17.4 -8.6 -11.8 -8.8 -11.6 -12.4C-11.5 -14.8 -14.6 -15.6 -15.3 -13.4'

export const largeSeal: SealShapes = {
  rings: [
    [93.4, 1.9],
    [89.4, 0.9],
  ],
  stand:
    'M-1.7 -48H1.7V-24H-1.7ZM-19 -25H19V-22H-19Z' +
    'M-8.21 -6H-5.2L-6.05 44H-9.55ZM-3.74 -6H-0.73L-0.85 44H-4.35ZM0.73 -6H3.74L4.35 44H0.85ZM5.2 -6H8.21L9.55 44H6.05Z' +
    'M-14 50H14V53H-14ZM-18.5 55H18.5V58.4H-18.5Z',
  details: [
    { d: `M3 -19.4${volute}M-3 -19.4${mirroredVolute}`, width: 1.5 },
    { d: 'M-9.5 -9.4Q0 -5.6 9.5 -9.4', width: 1.3 },
    { d: 'M-10.6 47H10.6', width: 1.9 },
  ],
  knob: { cy: -57, r: 3.4 },
  beam: 'M47 -1.3C32.9 -7.6 18.8 -1.68 0 -6.72C-18.8 -1.68 -32.9 -7.6 -47 -1.3A1.3 1.3 0 0 0 -47 1.3C-32.9 -3.32 -18.8 2.94 0 2.94C18.8 2.94 32.9 -3.32 47 1.3A1.3 1.3 0 0 0 47 -1.3Z',
  pivot: -48,
  arm: 47,
  cords: { d: 'M-16.5 50L0 0L16.5 50M0 0V50', width: 1 },
  bowl:
    'M-1.7 0A1.7 1.7 0 0 1 1.7 0A1.7 1.7 0 0 1 -1.7 0Z' +
    'M-17.7 49.25H17.7A0.75 0.75 0 0 1 17.7 50.75H-17.7A0.75 0.75 0 0 1 -17.7 49.25Z' +
    'M-16.5 51.88H16.5C14.19 59.2 6.93 61.5 0 61.5C-6.93 61.5 -14.19 59.2 -16.5 51.88Z',
}

/** The simplified version for small sizes, with thicker lines. */
export const smallSeal: SealShapes = {
  rings: [
    [92.6, 3.6],
    [83.4, 2.8],
  ],
  stand:
    'M-3.2 -46H3.2V-20H-3.2ZM-17 -21H17V-12H-17Z' +
    'M-8.69 -8H-4.04L-4.7 44H-10.1ZM-2.32 -8H2.32L2.7 44H-2.7ZM4.04 -8H8.69L10.1 44H4.7Z' +
    'M-15 47H15V52H-15ZM-22 55H22V61H-22Z',
  knob: { cy: -55.5, r: 6 },
  beam: 'M50 -2.8C35 -10.3 20 -2 0 -8C-20 -2 -35 -10.3 -50 -2.8A2.8 2.8 0 0 0 -50 2.8C-35 -2.7 -20 3.5 0 3.5C20 3.5 35 -2.7 50 2.8A2.8 2.8 0 0 0 50 -2.8Z',
  pivot: -46,
  arm: 50,
  cords: { d: 'M-18 48L0 0L18 48', width: 3.2 },
  bowl: 'M-18 48H18C15.48 59.2 7.56 62 0 62C-7.56 62 -15.48 59.2 -18 48Z',
}
