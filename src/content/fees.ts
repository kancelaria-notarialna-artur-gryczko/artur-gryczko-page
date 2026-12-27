import { entries, line, lines, type Saved } from '../lib/saved.ts'
import { fold } from '../lib/text.ts'
import data from './fees.json' with { type: 'json' }

const saved: Saved<{
  table: { service: string; price: string }[]
  priceNote: string
  intro: string
  parts: { title: string; text: string }[]
}> = data

export type Price = {
  /** For example "200 zł". Empty when the line has no amount. */
  amount: string
  /** The rest of the line, for example "zwykły". */
  text: string
}

/** Takes the amount out of a line, so that amounts stand in one column: "zwykły: 200 zł", "60 zł za pełnomocnictwo". */
function price(text: string): Price {
  const match = /^(?:(.+?):\s*)?(\d[\d\s]*(?:,\d\d)?\s*zł)(?:\s+(.+))?$/.exec(text)
  if (!match) return { amount: '', text }
  const [, before = '', amount, after = ''] = match
  return { amount, text: [before, after].filter(Boolean).join(' ') }
}

export const fees = {
  intro: line(saved?.intro),
  priceNote: line(saved?.priceNote),
  /** Each line of the price is a separate entry of `prices`. */
  table: entries(saved?.table)
    .map(({ service, price: text }) => ({ service: line(service), prices: lines(text).map(price) }))
    .filter(({ service }) => service),
  parts: entries(saved?.parts)
    .map(({ title, text }) => ({ title: line(title), text: line(text) }))
    .filter(({ title }) => title),
}

/**
 * The prices of a service. The two lists are separate in Pages CMS, so the names decide: one has to begin with
 * the whole other one, as in "Testament notarialny" and "Testament".
 */
export function pricesFor(service: string): Price[] {
  const name = `${fold(service)} `
  const row = fees.table.find((item) => {
    const other = `${fold(item.service)} `
    return name.startsWith(other) || other.startsWith(name)
  })
  return row?.prices ?? []
}
