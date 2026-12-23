import { guillocheBand } from '../lib/patterns.ts'
import styles from './Seal.module.css'

const outer = guillocheBand({ radius: 84, amplitude: 9, lobes: 36, strands: 4 })
const middle = guillocheBand({ radius: 63, amplitude: 13, lobes: 18, strands: 5 })
const inner = guillocheBand({ radius: 45, amplitude: 6, lobes: 24, strands: 3 })
const markBands = [
  guillocheBand({ radius: 79, amplitude: 14, lobes: 10, strands: 4 }),
  guillocheBand({ radius: 53, amplitude: 10, lobes: 8, strands: 4 }),
]

/** Decorative rosette in the style of the security patterns printed on official documents. */
export function Seal() {
  return (
    <svg className={styles.seal} viewBox="-100 -100 200 200" aria-hidden="true">
      <circle className={styles.disc} r="99" />
      {[outer, middle, inner].map((band, i) => (
        <g key={i} className={styles.band} data-reverse={i === 1 || undefined}>
          {band.map((d) => (
            <path key={d} d={d} pathLength={1} style={{ animationDelay: `${0.25 + i * 0.2}s` }} />
          ))}
        </g>
      ))}
      <text className={styles.initials} y="13">
        AG
      </text>
    </svg>
  )
}

/**
 * Small version for the header and footer. Its two bands turn constantly in opposite directions.
 * The strands of a band turn together: if they moved separately, they would line up now and then
 * and form a gear. Each band is its own SVG, so the browser can move it without redrawing it.
 */
export function SealMark({ size = 42 }: { size?: number }) {
  return (
    <span className={styles.mark} style={{ width: size, height: size }} aria-hidden="true">
      {markBands.map((band, i) => (
        <svg key={i} className={styles.ring} viewBox="-100 -100 200 200">
          {band.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      ))}
      <svg viewBox="-100 -100 200 200">
        <circle r="34" />
      </svg>
    </span>
  )
}
