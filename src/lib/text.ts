const ABBREVIATIONS = 'al|art|godz|lit|lok|np|nr|os|pkt|pl|poz|str|tel|ul|ust|woj'

/** Spaces that must not end a line: after one-letter words, abbreviations and numbers, and in "Maja 3". */
const STICKY_SPACE = new RegExp(
  [
    `(?<=(?:^|[\\s(„])(?:[aiouwzAIOUWZ]|(?:${ABBREVIATIONS})\\.)) `,
    '(?<=\\d) (?=[\\p{L}\\d])',
    '(?<=\\p{Lu}\\p{Ll}+) (?=\\d)',
  ].join('|'),
  'gu',
)

/** Makes the spaces that must not end a line non-breaking. */
export function t(text: string): string {
  return text.replace(STICKY_SPACE, '\u00a0')
}

/** Lowercases and strips Polish diacritics. Keeps the string length, so indexes stay valid. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}
