import type { PhotoSlot } from '../content/photos.ts'
import { Contours } from './Contours.tsx'
import { Icon } from './Icon.tsx'
import styles from './Photo.module.css'

type PhotoProps = {
  photo: PhotoSlot
  /** Load right away instead of lazily. Use it for photos visible without scrolling. */
  eager?: boolean
  className?: string
}

/** Shows the photo, or a labeled placeholder until the slot has a `src`. */
export function Photo({ photo, eager = false, className = '' }: PhotoProps) {
  if (photo.src) {
    return (
      <div className={`${styles.photo} ${className}`}>
        <img src={photo.src} alt={photo.label} loading={eager ? 'eager' : 'lazy'} />
      </div>
    )
  }

  return (
    <div className={`${styles.photo} ${className}`} role="img" aria-label={`Miejsce na zdjęcie: ${photo.label}`}>
      <Contours seed={photo.seed} />
      <span className={styles.label}>
        <Icon name="photo" size={18} />
        Zdjęcie: {photo.label}
      </span>
    </div>
  )
}
