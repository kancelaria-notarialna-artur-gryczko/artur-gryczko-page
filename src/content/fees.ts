import { entries, line, lines, type Saved } from '../lib/saved.ts'
import data from './fees.json' with { type: 'json' }

const saved: Saved<{
  table: { service: string; price: string }[]
  priceNote: string
  intro: string
  parts: { title: string; text: string }[]
}> = data

export const fees = {
  intro: line(saved?.intro),
  priceNote: line(saved?.priceNote),
  /** Each entry of `price` is shown on its own line. */
  table: entries(saved?.table)
    .map(({ service, price }) => ({ service: line(service), price: lines(price) }))
    .filter(({ service }) => service),
  parts: entries(saved?.parts)
    .map(({ title, text }) => ({ title: line(title), text: line(text) }))
    .filter(({ title }) => title),
}
