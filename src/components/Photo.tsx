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

/** Shows the photo, or a labeled placeholder until one is chosen. */
export function Photo({ photo, eager = false, className = '' }: PhotoProps) {
  if (photo.file) {
    return (
      <div className={`${styles.photo} ${className}`}>
        <img
          {...photo.file}
          alt={photo.label}
          loading={eager ? 'eager' : 'lazy'}
          sizes={eager ? '(max-width: 860px) 100vw, 50vw' : 'auto, 100vw'}
        />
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
