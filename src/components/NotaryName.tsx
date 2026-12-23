import { office } from '../content/office.ts'
import styles from './NotaryName.module.css'

/** The notary's name with the title in much smaller text in front of it. */
export function NotaryName({ className }: { className: string }) {
  return (
    <span className={`${styles.name} ${className}`}>
      <span className={styles.title}>{office.notaryTitle}</span> {office.notary}
    </span>
  )
}
