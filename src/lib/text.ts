/** Keeps single-letter Polish words (w, z, i, o, u, a) from being left at the end of a line. */
export function t(text: string): string {
  return text.replace(/(?<=^|[\s(„])([aiouwz]) /gi, '$1\u00a0')
}

/** Shortens a text to whole sentences, or to whole words when the sentences are too long. */
export function excerpt(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  const cut = text.slice(0, maxLength + 1)
  const sentences = cut.match(/^.*[.!?](?=\s\p{Lu})/su)?.[0] ?? ''
  if (sentences.length > maxLength / 2) return sentences
  return `${cut.replace(/\s+\S*$/, '').replace(/[\s.,;:–-]+$/, '')}…`
}

/** Lowercases and strips Polish diacritics. Keeps the string length, so indexes stay valid. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}
