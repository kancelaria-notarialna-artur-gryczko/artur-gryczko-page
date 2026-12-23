import { t } from '../lib/text.ts'

// Draft copy: the notary should review it before publication.
export const costParts: { title: string; text: string }[] = [
  {
    title: 'Taksa notarialna',
    text: t('Wynagrodzenie notariusza. Maksymalne stawki określa rozporządzenie Ministra Sprawiedliwości.'),
  },
  { title: 'Podatek VAT', text: t('Doliczany do wynagrodzenia notariusza.') },
  {
    title: 'Podatek od czynności',
    text: t('W zależności od sprawy podatek od czynności cywilnoprawnych albo od spadków i darowizn. Notariusz pobiera go i przekazuje do urzędu skarbowego.'),
  },
  {
    title: 'Opłata sądowa',
    text: t('Pobierana, gdy akt zawiera wniosek o wpis do księgi wieczystej.'),
  },
  { title: 'Wypisy aktu', text: t('Egzemplarze aktu dla stron, sądu i urzędów, rozliczane od strony.') },
]

/** `null` renders a visible placeholder. */
export const feeTable: { service: string; price: string | null }[] = [
  { service: 'Umowa sprzedaży nieruchomości', price: null },
  { service: 'Umowa darowizny', price: null },
  { service: 'Testament', price: null },
  { service: 'Akt poświadczenia dziedziczenia', price: null },
  { service: 'Umowa majątkowa małżeńska', price: null },
  { service: 'Pełnomocnictwo', price: null },
  { service: 'Poświadczenie podpisu', price: null },
]
