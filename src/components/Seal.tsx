import type { CSSProperties } from 'react'
import { guillocheBand } from '../lib/patterns.ts'
import styles from './Seal.module.css'

// A band looks the same after turning by 360° / lobes, so a tick has to be a multiple of that.
const sealBands = [
  { tick: 10, strands: guillocheBand({ radius: 84, amplitude: 9, lobes: 36, strands: 4 }) },
  { tick: -20, strands: guillocheBand({ radius: 63, amplitude: 13, lobes: 18, strands: 5 }) },
  { tick: 30, strands: guillocheBand({ radius: 45, amplitude: 6, lobes: 24, strands: 3 }) },
]
const markBands = [
  guillocheBand({ radius: 79, amplitude: 14, lobes: 10, strands: 4 }),
  guillocheBand({ radius: 53, amplitude: 10, lobes: 8, strands: 4 }),
]

/**
 * Decorative rosette in the style of the security patterns printed on official documents.
 * It draws itself once, then its bands tick like a watch. Each band is its own SVG, so the browser
 * can turn it without redrawing it.
 */
export function Seal() {
  return (
    <div className={styles.seal} aria-hidden="true">
      <svg viewBox="-100 -100 200 200">
        <circle className={styles.disc} r="99" />
        <text className={styles.initials} y="13.7">
          AG
        </text>
      </svg>
      {sealBands.map(({ tick, strands }, i) => (
        <svg
          key={i}
          className={styles.band}
          viewBox="-100 -100 200 200"
          style={{ '--tick': `${tick}deg` } as CSSProperties}
        >
          {strands.map((d) => (
            <path key={d} d={d} pathLength={1} style={{ animationDelay: `${0.25 + i * 0.2}s` }} />
          ))}
        </svg>
      ))}
    </div>
  )
}

/**
 * Small version for the header and footer, which keeps drawing itself.
 * Set `--mark-size` on a parent to change its size.
 */
export function SealMark() {
  return (
    <svg className={styles.mark} viewBox="-100 -100 200 200" aria-hidden="true">
      {markBands.map((band, i) => (
        <g key={i}>
          {band.map((d) => (
            <path key={d} d={d} pathLength={1} />
          ))}
        </g>
      ))}
      <circle r="34" />
    </svg>
  )
}
