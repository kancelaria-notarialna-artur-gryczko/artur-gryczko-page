import type { PhotoSlot } from '../content/photos.ts'
import styles from './Photo.module.css'

type Props = {
  photo: PhotoSlot
  className?: string
  /** For a photo at the top of a page: how wide it is there. It then loads right away. */
  topSizes?: string
}

/** Shows the photo chosen in Pages CMS, or nothing until there is one. */
export function Photo({ photo, className = '', topSizes }: Props) {
  if (!photo.file) return null

  return (
    <div className={`${styles.photo} ${className}`}>
      <img
        {...photo.file}
        alt={photo.label}
        {...(topSizes ? { sizes: topSizes, fetchPriority: 'high' } : { sizes: 'auto, 100vw', loading: 'lazy' })}
      />
    </div>
  )
}
