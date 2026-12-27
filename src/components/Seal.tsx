import { useRef } from 'react'
import styles from './Seal.module.css'
import { largeSeal, smallSeal, type SealShapes } from './sealShapes.ts'
import { useScaleMotion } from './useScaleMotion.ts'

function Drawing({ shapes, className }: { shapes: SealShapes; className: string }) {
  const { rings, stand, details, knob, beam, pivot, arm, cords, bowl } = shapes
  const ref = useRef<SVGSVGElement>(null)
  useScaleMotion(ref, shapes)

  return (
    <svg ref={ref} className={`${styles.seal} ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <circle className={styles.ground} r="98" />
      {rings.map(([r, width]) => (
        <circle key={r} className={styles.line} r={r} strokeWidth={width} />
      ))}
      <path d={stand} />
      {details?.map(({ d, width }) => (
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

/** The office's logo. The scale moves only while the pointer is over it. */
export function Seal() {
  return <Drawing shapes={largeSeal} className={styles.large} />
}

/**
 * Simplified version for the header and footer.
 * Set `--mark-size` on a parent to change its size.
 */
export function SealMark() {
  return <Drawing shapes={smallSeal} className={styles.mark} />
}
