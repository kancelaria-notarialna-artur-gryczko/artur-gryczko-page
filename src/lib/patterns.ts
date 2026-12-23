type Point = [x: number, y: number]

function toPath(points: Point[]): string {
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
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
