/** Size of the drawing in mapShapes.ts in meters, and the place in its middle. */
export const MAP_WIDTH = 2800
export const MAP_HEIGHT = 1500
const CENTER = { lat: 54.0384668, lng: 22.5079723 }

/** The map shows at least this much around the office, in meters. */
const MARGIN = 350

const METERS_PER_DEGREE = 111320

export type MapPoint = { x: number; y: number }

/** Where a place lies on the drawing, or `null` when it is outside or too close to the edge. */
export function mapPoint(place: { lat: number; lng: number } | null): MapPoint | null {
  if (!place) return null
  const x = MAP_WIDTH / 2 + (place.lng - CENTER.lng) * METERS_PER_DEGREE * Math.cos((CENTER.lat * Math.PI) / 180)
  const y = MAP_HEIGHT / 2 + (CENTER.lat - place.lat) * METERS_PER_DEGREE
  const inside = x > MARGIN && x < MAP_WIDTH - MARGIN && y > MARGIN && y < MAP_HEIGHT - MARGIN
  return inside ? { x: Math.round(x), y: Math.round(y) } : null
}
