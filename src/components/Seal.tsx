import { guillocheBand } from '../lib/patterns.ts'
import styles from './Seal.module.css'

const outer = guillocheBand({ radius: 84, amplitude: 9, lobes: 36, strands: 4 })
const middle = guillocheBand({ radius: 63, amplitude: 13, lobes: 18, strands: 5 })
const inner = guillocheBand({ radius: 45, amplitude: 6, lobes: 24, strands: 3 })
const markBand = guillocheBand({ radius: 72, amplitude: 20, lobes: 12, strands: 3 })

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

/** Small version for the header and footer. */
export function SealMark({ size = 42 }: { size?: number }) {
  return (
    <svg className={styles.mark} width={size} height={size} viewBox="-100 -100 200 200" aria-hidden="true">
      {markBand.map((d) => (
        <path key={d} d={d} />
      ))}
      <circle r="34" />
    </svg>
  )
}
