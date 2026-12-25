import { useState } from 'react'
import { office } from '../content/office.ts'
import { t } from '../lib/text.ts'
import { Contours } from './Contours.tsx'
import styles from './OfficeMap.module.css'

/** Loads the map only on request, so visitors' data does not reach a third party without their action. */
export function OfficeMap({ lat, lng }: { lat: number; lng: number }) {
  const [shown, setShown] = useState(false)
  const bounds = [lng - 0.006, lat - 0.0028, lng + 0.006, lat + 0.0028].join(',')
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bounds)}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <div className={styles.map}>
      {shown ? (
        <iframe src={mapUrl} title={`Mapa: ${office.street}, ${office.city}`} />
      ) : (
        <>
          <Contours seed={2.1} />
          <div className={styles.prompt}>
            <button type="button" className="button" onClick={() => setShown(true)}>
              Pokaż mapę
            </button>
            <p>{t('Mapa zostanie pobrana z serwisu OpenStreetMap.')}</p>
          </div>
        </>
      )}
    </div>
  )
}
