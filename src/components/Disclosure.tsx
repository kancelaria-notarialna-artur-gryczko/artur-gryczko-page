import type { ReactNode } from 'react'
import styles from './Disclosure.module.css'
import { Icon } from './Icon.tsx'

type Props = {
  id: string
  title: string
  /** Date of the entry (yyyy-mm-dd), shown next to the title. */
  date?: string
  heading?: 'h2' | 'h3'
  children: ReactNode
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'long', timeZone: 'UTC' })

/** Expandable entry that can be linked to by its id. */
export function Disclosure({ id, title, date, heading: Heading = 'h3', children }: Props) {
  return (
    <details id={id} className={date ? `${styles.disclosure} ${styles.dated}` : styles.disclosure}>
      <summary>
        {date && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}
        <Heading>{title}</Heading>
        <Icon name="plus" size={22} />
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
