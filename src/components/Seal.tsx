import { useRef } from 'react'
import { guillocheBand } from '../lib/patterns.ts'
import styles from './Seal.module.css'
import { sealShapes } from './sealShapes.ts'
import { useScaleMotion } from './useScaleMotion.ts'

const markBands = [
  guillocheBand({ radius: 79, amplitude: 14, lobes: 10, strands: 4 }),
  guillocheBand({ radius: 53, amplitude: 10, lobes: 8, strands: 4 }),
]

/** The office's logo, a scale on a column. The scale moves only while the pointer is over it. */
export function Seal() {
  const { rings, stand, details, knob, beam, pivot, arm, cords, bowl } = sealShapes
  const ref = useRef<SVGSVGElement>(null)
  useScaleMotion(ref)

  return (
    <svg ref={ref} className={styles.seal} viewBox="-100 -100 200 200" aria-hidden="true">
      <circle className={styles.ground} r="98" />
      {rings.map(([r, width]) => (
        <circle key={r} className={styles.line} r={r} strokeWidth={width} />
      ))}
      <path d={stand} />
      {details.map(({ d, width }) => (
        <path key={d} className={styles.line} d={d} strokeWidth={width} />
      ))}
      <circle {...knob} />
      <path data-part="beam" d={beam} transform={`translate(0 ${pivot})`} />
      {[-arm, arm].map((x) => (
        <g key={x} data-part="pan" transform={`translate(${x} ${pivot})`}>
          <path className={styles.line} d={cords.d} strokeWidth={cords.width} />
          <path d={bowl} />
        </g>
      ))}
    </svg>
  )
}

/**
 * Small rosette for the header and footer, which keeps drawing itself.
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
