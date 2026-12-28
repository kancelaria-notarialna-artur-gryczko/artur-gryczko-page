import { useEffect, useState } from 'react'
import type { PhotoSlot } from '../content/photos.ts'
import { AppLink } from './AppLink.tsx'
import { Photo } from './Photo.tsx'
import styles from './SideNav.module.css'

type Props = {
  items: { id: string; title: string }[]
  /** Shown below the index, except on phones. */
  photo?: PhotoSlot
}

/** Index of the page's sections that marks the one being read. */
export function SideNav({ items, photo }: Props) {
  const [current, setCurrent] = useState(items[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setCurrent(visible.target.id)
      },
      // Watches a thin line a third of the way down the screen.
      { rootMargin: '-33% 0px -66% 0px' },
    )
    for (const { id } of items) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [items])

  return (
    <div className={styles.side}>
      <nav className={styles.sideNav} aria-label="Na tej stronie">
        {items.map(({ id, title }) => (
          <AppLink key={id} to={`#${id}`} aria-current={id === current ? 'location' : undefined}>
            {title}
          </AppLink>
        ))}
      </nav>
      {photo && <Photo photo={photo} className={styles.photo} />}
    </div>
  )
}
