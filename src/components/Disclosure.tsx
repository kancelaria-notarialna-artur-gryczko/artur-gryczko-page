import type { ReactNode } from 'react'
import styles from './Disclosure.module.css'
import { Icon } from './Icon.tsx'

/** Expandable entry that can be linked to by its id. */
export function Disclosure({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <details id={id} className={styles.disclosure}>
      <summary>
        <h3>{title}</h3>
        <Icon name="plus" size={22} />
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
