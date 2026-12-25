import { fold, t } from './text.ts'

/** Content saved by a form in Pages CMS (see .pages.yml). It leaves out every field that is empty. */
export type Saved<T> =
  | null
  | (T extends (infer Item)[] ? Saved<Item>[] : T extends object ? { [Key in keyof T]?: Saved<T[Key]> } : T)

type SavedText = string | null | undefined

/** The text on one line. */
export function line(text: SavedText): string {
  return t((text ?? '').replace(/\s+/g, ' ').trim())
}

/** The paragraphs of the text. Every line break starts a new one. */
export function lines(text: SavedText): string[] {
  return (text ?? '').split(/[\r\n]+/).map(line).filter(Boolean)
}

/** The entries of a list, without the empty ones. */
export function entries<Item>(list: (Item | null)[] | null | undefined): Item[] {
  return (list ?? []).filter((item) => item !== null)
}

/** Makes link ids from titles, for example "umowa-sprzedazy". Every id is given out only once. */
export function idMaker(prefix = ''): (title: string) => string {
  const used = new Set<string>()
  return (title) => {
    const base = prefix + (fold(title).match(/[a-z0-9]+/g)?.join('-') ?? 'wpis')
    let id = base
    for (let number = 2; used.has(id); number++) id = `${base}-${number}`
    used.add(id)
    return id
  }
}
