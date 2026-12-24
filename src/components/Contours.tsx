import { useMemo, type CSSProperties } from 'react'
import { lakeContours } from '../lib/patterns.ts'
import styles from './Contours.module.css'

/** Contour pattern that fills its positioned parent. */
export function Contours({ seed }: { seed: number }) {
  const lines = useMemo(() => lakeContours(seed), [seed])
  return (
    <svg
      className={styles.contours}
      viewBox="-200 -150 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {lines.map((d, i) => (
        <path key={d} d={d} style={{ '--depth': i / (lines.length - 1) } as CSSProperties} />
      ))}
    </svg>
  )
}
