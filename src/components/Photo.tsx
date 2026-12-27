import type { PhotoSlot } from '../content/photos.ts'
import styles from './Photo.module.css'

/** Shows the photo chosen in Pages CMS, or nothing until there is one. */
export function Photo({ photo, className = '' }: { photo: PhotoSlot; className?: string }) {
  if (!photo.file) return null

  return (
    <div className={`${styles.photo} ${className}`}>
      <img {...photo.file} alt={photo.label} loading="lazy" sizes="auto, 100vw" />
    </div>
  )
}
