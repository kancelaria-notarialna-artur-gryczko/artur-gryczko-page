/** Keeps single-letter Polish words (w, z, i, o, u, a) from being left at the end of a line. */
export function t(text: string): string {
  return text.replace(/(?<=^|[\s(„])([aiouwz]) /gi, '$1\u00a0')
}

/** Lowercases and strips Polish diacritics. Keeps the string length, so indexes stay valid. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}
