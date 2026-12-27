import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from '../lib/mapPosition.ts'
import styles from './MapDrawing.module.css'
import { mapShapes } from './mapShapes.ts'

/** Names along the streets. Each path runs in the reading direction. `west` marks those left of the office. */
const streets = [
  { name: 'ul. 1 Maja', d: 'M1451 788L1482 794L1529 791L1605 766' },
  { name: 'ul. Grunwaldzka', d: 'M1296 830L1356 861L1455 895L1502 923' },
  { name: 'pl. Wolności', d: 'M1072 800L1193 655', west: true },
  { name: 'ul. Armii Krajowej', d: 'M1040 531L1135 598L1212 657', west: true },
  { name: 'ul. Zamkowa', d: 'M1552 560L1564 679L1605 766' },
  { name: 'ul. Mazurska', d: 'M1610 775L1668 881L1759 1021' },
  { name: 'al. Lipowe', d: 'M1398 1283L1492 1112L1530 1036' },
  { name: 'ul. Nocznickiego', d: 'M1184 1026L1254 1122L1335 1236' },
]

/** How close the office must be to the building marked on the drawing, in meters. */
const SAME_BUILDING = 30

export default function MapDrawing({ office }: { office: MapPoint }) {
  const inMarkedBuilding = Math.hypot(office.x - MAP_WIDTH / 2, office.y - MAP_HEIGHT / 2) < SAME_BUILDING

  return (
    <svg className={styles.drawing} viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true">
      <defs>
        {streets.map(({ name, d }, index) => (
          <path key={name} id={`street-${index}`} d={d} />
        ))}
      </defs>
      <path className={styles.water} d={mapShapes.water} />
      <path className={styles.green} d={mapShapes.green} />
      <path className={styles.river} d={mapShapes.river} />
      <g className={styles.roads}>
        <path strokeWidth="2.5" d={mapShapes.foot} />
        <path strokeWidth="5" d={mapShapes.service} />
        <path strokeWidth="11" d={mapShapes.street} />
        <path strokeWidth="17" d={mapShapes.main} />
      </g>
      <path className={styles.buildings} d={mapShapes.buildings} />
      <path className={inMarkedBuilding ? styles.office : styles.buildings} d={mapShapes.office} />
      {streets.map(({ name, west }, index) => (
        <text key={name} className={styles.street} dy="0.34em" data-west={west}>
          <textPath href={`#street-${index}`} startOffset="50%" textAnchor="middle">
            {name}
          </textPath>
        </text>
      ))}
      <text className={styles.lake} data-lake x="1775" y="455" textAnchor="middle">
        Jezioro Oleckie
        <tspan x="1775" dy="1.15em">
          Wielkie
        </tspan>
      </text>
    </svg>
  )
}
