type Point = [x: number, y: number]

function toPath(points: Point[], closed = true): string {
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${closed ? 'Z' : ''}`
}

function closedCurve(steps: number, at: (angle: number) => Point): string {
  return toPath(Array.from({ length: steps }, (_, i) => at((i / steps) * Math.PI * 2)))
}

/** One band of a guilloche rosette: the same wavy ring repeated with shifted phases. */
export function guillocheBand(options: {
  radius: number
  amplitude: number
  lobes: number
  strands: number
}): string[] {
  const { radius, amplitude, lobes, strands } = options
  return Array.from({ length: strands }, (_, strand) => {
    const phase = (strand / strands) * Math.PI * 2
    return closedCurve(lobes * 14, (angle) => {
      const r = radius + amplitude * Math.sin(lobes * angle + phase)
      return [r * Math.cos(angle), r * Math.sin(angle)]
    })
  })
}

/** Nested contour lines, like the depth chart of a lake. Outermost first, so they stack correctly. */
export function lakeContours(seed: number, rings = 15): string[] {
  return Array.from({ length: rings }, (_, index) => {
    const i = rings - 1 - index
    const base = 14 + i * 21
    const drift = i * 0.055
    return closedCurve(110, (angle) => {
      const r =
        base *
        (1 +
          0.2 * Math.sin(2 * angle + seed + drift) +
          0.1 * Math.sin(3 * angle + seed * 2.3 - drift) +
          0.045 * Math.sin(5 * angle + seed * 3.7 + drift))
      return [r * 1.45 * Math.cos(angle), r * Math.sin(angle)]
    })
  })
}

/** The page area that the patterns below fill. */
export const BACKDROP_WIDTH = 1440
export const BACKDROP_HEIGHT = 900

/** Three ribbons of interlaced waves, like the engraving on a banknote. */
export function banknoteWaves(): string {
  const step = 12
  const strands = 12
  const turn = (Math.PI * 2) / BACKDROP_WIDTH
  const columns = Array.from({ length: BACKDROP_WIDTH / step + 3 }, (_, i) => (i - 1) * step)

  return [150, 450, 750]
    .flatMap((center, ribbon) =>
      Array.from({ length: strands }, (_, strand) => {
        const phase = (strand / strands) * Math.PI * 2 + ribbon
        const points = columns.map((x): Point => {
          const amplitude = 62 + 38 * Math.cos(1.5 * turn * x + ribbon * 2)
          return [x, center + amplitude * Math.sin(3 * turn * x + phase) + 16 * Math.sin(2 * turn * x + ribbon)]
        })
        return toPath(points, false)
      }),
    )
    .join('')
}

/** Repeatable random numbers from 0 to 1, so the pattern looks the same on every visit. */
function randomNumbers(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let n = Math.imul(state ^ (state >>> 15), 1 | state)
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n
    return ((n ^ (n >>> 14)) >>> 0) / 2 ** 32
  }
}

function area(shape: Point[]): number {
  const doubled = shape.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = shape[(i + 1) % shape.length]
    return sum + x * nextY - nextX * y
  }, 0)
  return Math.abs(doubled) / 2
}

/** The part of the shape that lies more than `distance` past the line through `origin`, in the `normal` direction. */
function cut(shape: Point[], origin: Point, normal: Point, distance: number): Point[] {
  const depths = shape.map(([x, y]) => (x - origin[0]) * normal[0] + (y - origin[1]) * normal[1] - distance)
  return shape.flatMap((point, i) => {
    const next = (i + 1) % shape.length
    const kept: Point[] = depths[i] >= 0 ? [point] : []
    if (depths[i] * depths[next] < 0) {
      const t = depths[i] / (depths[i] - depths[next])
      kept.push([point[0] + (shape[next][0] - point[0]) * t, point[1] + (shape[next][1] - point[1]) * t])
    }
    return kept
  })
}

/** Plots of land with roads between them, like a cadastral map. */
export function landPlots(): string {
  const random = randomNumbers(11)
  const roads = 5
  const plots: string[] = []

  /** Cuts the shape across its longest side until the pieces are the size of a plot. */
  function divide(shape: Point[], depth: number) {
    if (shape.length < 3) return
    if (area(shape) < 9000 + random() * 16000 || depth > 12) {
      plots.push(toPath(shape))
      return
    }

    const sides = shape.map((from, i) => {
      const to = shape[(i + 1) % shape.length]
      return { from, dx: to[0] - from[0], dy: to[1] - from[1] }
    })
    const { from, dx, dy } = sides.reduce((a, b) => (Math.hypot(b.dx, b.dy) > Math.hypot(a.dx, a.dy) ? b : a))
    const position = 0.36 + random() * 0.28
    const angle = Math.atan2(dy, dx) + (random() - 0.5) * 0.24
    const origin: Point = [from[0] + dx * position, from[1] + dy * position]
    const halfRoad = depth < roads ? 7 : 0

    divide(cut(shape, origin, [Math.cos(angle), Math.sin(angle)], halfRoad), depth + 1)
    divide(cut(shape, origin, [-Math.cos(angle), -Math.sin(angle)], halfRoad), depth + 1)
  }

  // Tilted and larger than the page, so no plot is parallel to the text and no edge shows.
  const tilt = -0.2
  const corners: Point[] = [
    [-1220, -950],
    [1220, -950],
    [1220, 950],
    [-1220, 950],
  ]
  divide(
    corners.map(([x, y]) => [
      BACKDROP_WIDTH / 2 + x * Math.cos(tilt) - y * Math.sin(tilt),
      BACKDROP_HEIGHT / 2 + x * Math.sin(tilt) + y * Math.cos(tilt),
    ]),
    0,
  )
  return plots.join('')
}

/** The § of the Archivo typeface, 100 units high and centered on 0, 0. */
export const PARAGRAPH_SIGN =
  'M-0.4 50Q-6.7 50 -11.3 48.7Q-15.9 47.4 -19 45.1Q-22 42.8 -23.5 39.8Q-24.9 36.8 -24.9 33.5Q-24.9 32.9 -24.9 32.3Q-24.8 31.6 -24.8 31.3H-14.3V32.4Q-14.3 34.1 -13.7 35.8Q-13.1 37.5 -11.5 38.9Q-9.8 40.2 -7 41Q-4.2 41.8 0.2 41.8Q4.9 41.8 8 40.6Q11.2 39.3 12.8 37.1Q14.5 34.9 14.5 31.9Q14.5 28.6 12.3 26.4Q10 24.2 6.4 22.6Q2.7 21 -1.7 19.6Q-6.1 18.2 -10.5 16.5Q-14.8 14.9 -18.5 12.6Q-22.2 10.2 -24.4 6.8Q-26.6 3.3 -26.6 -1.7Q-26.6 -5.1 -25.3 -8Q-24 -11 -21.6 -13.3Q-19.3 -15.7 -16 -17.4Q-19.9 -19.7 -22.5 -23.2Q-25 -26.7 -25 -32.1Q-25 -36.3 -23.3 -39.6Q-21.5 -42.9 -18.2 -45.2Q-14.9 -47.6 -10.2 -48.8Q-5.5 -50 0.4 -50Q6.7 -50 11.3 -48.7Q15.9 -47.4 19 -45.1Q22 -42.8 23.5 -39.8Q24.9 -36.8 24.9 -33.5Q24.9 -33 24.9 -32.3Q24.9 -31.6 24.8 -31.3H14.3V-32.4Q14.3 -34.1 13.7 -35.8Q13 -37.4 11.4 -38.8Q9.8 -40.1 7 -40.9Q4.2 -41.7 -0.2 -41.7Q-4.8 -41.7 -8 -40.5Q-11.2 -39.3 -12.9 -37.1Q-14.5 -34.9 -14.5 -31.9Q-14.5 -28.6 -12.3 -26.4Q-10 -24.2 -6.4 -22.6Q-2.7 -21 1.7 -19.6Q6.1 -18.2 10.5 -16.5Q14.8 -14.9 18.5 -12.6Q22.2 -10.2 24.4 -6.8Q26.6 -3.4 26.6 1.7Q26.6 5.1 25.3 8.1Q24 11 21.6 13.3Q19.3 15.7 16 17.4Q19.9 19.7 22.5 23.2Q25 26.7 25 32.1Q25 36.3 23.3 39.6Q21.5 42.9 18.2 45.2Q14.9 47.6 10.2 48.8Q5.5 50 -0.4 50ZM8.5 13.6Q12.1 12.2 14.2 9.7Q16.4 7.2 16.4 3.7Q16.4 -0.4 14.2 -3Q11.9 -5.6 8.2 -7.3Q4.5 -9.1 0.1 -10.5Q-4.3 -11.9 -8.7 -13.6Q-12.1 -12.2 -14.3 -9.6Q-16.4 -7.1 -16.4 -3.7Q-16.4 0.3 -14.2 3Q-11.9 5.7 -8.3 7.5Q-4.6 9.3 -0.2 10.7Q4.2 12.1 8.5 13.6Z'

/** Rings of paragraph signs around two centers, like the text on a round seal. */
export function sealRings() {
  const seals = [
    { x: 1210, y: 330, scale: 1 },
    { x: 120, y: 840, scale: 0.8 },
  ]
  const rings = [
    { radius: 62, count: 12, size: 30 },
    { radius: 112, count: 18, size: 36 },
    { radius: 172, count: 24, size: 42 },
    { radius: 242, count: 28, size: 50 },
    { radius: 324, count: 32, size: 60 },
  ]
  const borders = [34, 86, 140, 205, 281, 366]

  return {
    circles: seals.flatMap(({ x, y, scale }) => borders.map((radius) => ({ cx: x, cy: y, r: radius * scale }))),
    /** Where each sign goes, as an SVG transform. */
    signs: seals.flatMap(({ x, y, scale }) =>
      rings.flatMap(({ radius, count, size }, ring) =>
        Array.from({ length: count }, (_, i) => {
          const degrees = (i / count) * 360 + ring * 7.5
          return `translate(${x} ${y}) rotate(${degrees.toFixed(1)}) translate(0 ${-radius * scale}) scale(${(size * scale) / 100})`
        }),
      ),
    ),
  }
}
