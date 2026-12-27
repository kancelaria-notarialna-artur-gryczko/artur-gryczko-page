import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { paths } from '../content/pages.ts'
import {
  BACKDROP_HEIGHT,
  BACKDROP_WIDTH,
  PARAGRAPH_SIGN,
  banknoteWaves,
  lakeContours,
  sealRings,
} from '../lib/patterns.ts'
import styles from './Backdrop.module.css'

type Pattern = {
  viewBox: string
  /** Which side stays visible on narrow screens. The middle when left out. */
  side?: 'right'
  /** 1 is the standard strength, 1.5 is half as strong again. */
  strength: number
  draw: () => ReactNode
}

const page = `0 0 ${BACKDROP_WIDTH} ${BACKDROP_HEIGHT}`

const patterns = {
  banknoteWaves: { viewBox: page, strength: 1.5, draw: () => <path d={banknoteWaves()} /> },
  sealRings: { viewBox: page, side: 'right', strength: 1, draw: drawSealRings },
  lakeContours: { viewBox: '-200 -150 400 300', strength: 1, draw: () => <path d={lakeContours(4.2).join('')} /> },
} satisfies Record<string, Pattern>

const patternByPath: Record<string, keyof typeof patterns> = {
  [paths.services]: 'banknoteWaves',
  [paths.documents]: 'banknoteWaves',
  [paths.news]: 'sealRings',
}

function drawSealRings() {
  const { circles, signs } = sealRings()
  return (
    <>
      <defs>
        {/* An attribute, because rules from the stylesheet do not reach the copies made by <use>. */}
        <path id="paragraph-sign" d={PARAGRAPH_SIGN} vectorEffect="non-scaling-stroke" />
      </defs>
      {circles.map((circle) => (
        <circle key={`${circle.cx} ${circle.r}`} {...circle} />
      ))}
      {signs.map((transform) => (
        <use key={transform} href="#paragraph-sign" transform={transform} />
      ))}
    </>
  )
}

/** Pages that begin with the map instead. */
const withMap: string[] = [paths.home, paths.contact]

/** Faint line pattern behind the top of the page. It fades out before the longer texts begin. */
export function Backdrop() {
  const { pathname } = useLocation()
  const { viewBox, side, strength, draw }: Pattern = patterns[patternByPath[pathname] ?? 'lakeContours']
  const lines = useMemo(() => draw(), [draw])

  if (withMap.includes(pathname)) return null

  return (
    <svg
      className={styles.backdrop}
      style={{ '--strength': strength } as CSSProperties}
      viewBox={viewBox}
      preserveAspectRatio={side === 'right' ? 'xMaxYMid slice' : 'xMidYMid slice'}
      aria-hidden="true"
    >
      {lines}
    </svg>
  )
}
