import type { ReactNode } from 'react'
import styles from './Disclosure.module.css'
import { Icon } from './Icon.tsx'

type Props = {
  id: string
  title: string
  /** Date of the entry (yyyy-mm-dd), shown next to the title. */
  date?: string
  /** Paragraphs that stay visible while the entry is closed. */
  intro?: string[]
  /** Says next to the plus sign what the entry opens. */
  more?: string
  heading?: 'h2' | 'h3'
  /** An entry without it only shows its title and intro. */
  children: ReactNode
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'long', timeZone: 'UTC' })

/** Expandable entry that can be linked to by its id. */
export function Disclosure({ id, title, date, intro = [], more, heading: Heading = 'h3', children }: Props) {
  const top = (
    <>
      {date && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}
      <div className={styles.heading}>
        <Heading>{title}</Heading>
        {intro.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </>
  )

  if (!children) {
    return (
      <div id={id} className={`${styles.disclosure} ${styles.plain}`}>
        {top}
      </div>
    )
  }

  return (
    <details id={id} className={date ? `${styles.disclosure} ${styles.dated}` : styles.disclosure}>
      <summary>
        {top}
        <span className={more ? `${styles.more} ${styles.words}` : styles.more}>
          {more}
          <Icon name="plus" size={22} />
        </span>
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
