import { lazy, Suspense, type CSSProperties } from 'react'
import { office } from '../content/office.ts'
import { mapPoint } from '../lib/mapPosition.ts'
import { t } from '../lib/text.ts'
import styles from './OfficeMap.module.css'
import { Seal } from './Seal.tsx'

const MapDrawing = lazy(() => import('./MapDrawing.tsx'))

const point = mapPoint(office.coordinates)

/**
 * Map of the center of Olecko with the logo standing on the office. It is part of the site, so no visitor
 * data reaches a third party. Set `--office-x`, `--office-y` (place of the office in the box) and `--scale`
 * (pixels per meter) in `className`.
 */
export function OfficeMap({ className = '' }: { className?: string }) {
  return (
    <div
      className={`${styles.map} ${className}`}
      style={point ? ({ '--map-x': point.x, '--map-y': point.y } as CSSProperties) : undefined}
      role="group"
      aria-label={t(`Mapa: ${office.street}, ${office.city}`)}
    >
      {point && (
        <div className={styles.ground}>
          <Suspense>
            <MapDrawing office={point} />
          </Suspense>
        </div>
      )}
      <div className={styles.pin}>
        <Seal />
      </div>
      {point && (
        <a className={styles.source} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © autorzy OpenStreetMap
        </a>
      )}
    </div>
  )
}
