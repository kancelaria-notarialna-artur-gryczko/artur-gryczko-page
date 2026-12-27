/**
 * Outlines of the logo, drawn on a canvas from -100 to 100: a scale that rests on an Ionic column,
 * inside a double border. The beam is drawn around the point it turns on, a pan around the point it
 * hangs from.
 */
const volute = 'H12.4C17.4 -19.4 19.6 -15.8 18.6 -12.4C17.4 -8.6 11.8 -8.8 11.6 -12.4C11.5 -14.8 14.6 -15.6 15.3 -13.4'
const mirroredVolute =
  'H-12.4C-17.4 -19.4 -19.6 -15.8 -18.6 -12.4C-17.4 -8.6 -11.8 -8.8 -11.6 -12.4C-11.5 -14.8 -14.6 -15.6 -15.3 -13.4'

export const sealShapes = {
  /** Radius and width of the lines of the border. */
  rings: [
    [93.4, 1.9],
    [89.4, 0.9],
  ],
  /** Everything that stands still. */
  stand:
    'M-1.7 -48H1.7V-24H-1.7ZM-19 -25H19V-22H-19Z' +
    'M-8.21 -6H-5.2L-6.05 44H-9.55ZM-3.74 -6H-0.73L-0.85 44H-4.35ZM0.73 -6H3.74L4.35 44H0.85ZM5.2 -6H8.21L9.55 44H6.05Z' +
    'M-14 50H14V53H-14ZM-18.5 55H18.5V58.4H-18.5Z',
  /** Fine lines of the capital and the base of the column. */
  details: [
    { d: `M3 -19.4${volute}M-3 -19.4${mirroredVolute}`, width: 1.5 },
    { d: 'M-9.5 -9.4Q0 -5.6 9.5 -9.4', width: 1.3 },
    { d: 'M-10.6 47H10.6', width: 1.9 },
  ],
  knob: { cy: -57, r: 3.4 },
  beam: 'M47 -1.3C32.9 -7.6 18.8 -1.68 0 -6.72C-18.8 -1.68 -32.9 -7.6 -47 -1.3A1.3 1.3 0 0 0 -47 1.3C-32.9 -3.32 -18.8 2.94 0 2.94C18.8 2.94 32.9 -3.32 47 1.3A1.3 1.3 0 0 0 47 -1.3Z',
  /** Height of the point the beam turns on, and half of its length. */
  pivot: -48,
  arm: 47,
  cords: { d: 'M-16.5 50L0 0L16.5 50M0 0V50', width: 1 },
  bowl:
    'M-1.7 0A1.7 1.7 0 0 1 1.7 0A1.7 1.7 0 0 1 -1.7 0Z' +
    'M-17.7 49.25H17.7A0.75 0.75 0 0 1 17.7 50.75H-17.7A0.75 0.75 0 0 1 -17.7 49.25Z' +
    'M-16.5 51.88H16.5C14.19 59.2 6.93 61.5 0 61.5C-6.93 61.5 -14.19 59.2 -16.5 51.88Z',
}
