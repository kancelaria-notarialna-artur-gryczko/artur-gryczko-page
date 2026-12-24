import { t } from '../lib/text.ts'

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

/** Each entry of `price` is shown on its own line. */
export const feeTable: { service: string; price: string[] }[] = [
  { service: 'Umowa sprzedaży nieruchomości', price: [t('Co do zasady naliczana od wartości przedmiotu umowy')] },
  { service: 'Umowa darowizny', price: [t('Od wartości przedmiotu umowy')] },
  {
    service: 'Testament',
    price: [
      'zwykły: 200\u00a0zł',
      t('z zapisem, poleceniem lub wydziedziczeniem: 300\u00a0zł'),
      'zapis windykacyjny: 400\u00a0zł',
    ],
  },
  { service: 'Akt poświadczenia dziedziczenia', price: ['200\u00a0zł plus opłaty za protokoły'] },
  { service: 'Umowa majątkowa małżeńska', price: ['400\u00a0zł'] },
  { service: 'Pełnomocnictwo', price: ['do jednej czynności: 100\u00a0zł', 'do kilku: 200\u00a0zł'] },
  {
    service: 'Poświadczenie podpisu',
    price: [t('60\u00a0zł za pełnomocnictwo i inny dokument bez określenia sumy w jego treści')],
  },
]
