import { useMemo, type CSSProperties } from 'react'
import { lakeContours } from '../lib/patterns.ts'
import styles from './Contours.module.css'

/** Contour pattern that fills its positioned parent, or stays faintly behind the page as a backdrop. */
export function Contours({ seed, backdrop = false }: { seed: number; backdrop?: boolean }) {
  const lines = useMemo(() => lakeContours(seed), [seed])
  return (
    <svg
      className={backdrop ? styles.backdrop : styles.contours}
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
