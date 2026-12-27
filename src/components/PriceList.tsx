import { fees, type Price } from '../content/fees.ts'
import styles from './PriceList.module.css'

type PriceListProps = {
  prices: Price[]
  /** Adds what has to be paid on top of the amounts. */
  withNote?: boolean
}

/** Prices one under another, with the amounts in their own column. */
export function PriceList({ prices, withNote = false }: PriceListProps) {
  return (
    <>
      <ul className={styles.prices}>
        {prices.map(({ amount, text }, index) => (
          <li key={index}>
            {amount && <strong>{amount}</strong>}
            {text && <span className={amount ? undefined : styles.wide}>{text}</span>}
          </li>
        ))}
      </ul>
      {withNote && fees.priceNote && prices.some(({ amount }) => amount) && (
        <p className={styles.note}>{fees.priceNote}</p>
      )}
    </>
  )
}
