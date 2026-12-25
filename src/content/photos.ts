import files, { type PhotoFile } from 'virtual:photos'

export type PhotoSlot = {
  /** What the photo should show. Displayed on the placeholder and used as the alt text. */
  label: string
  /** The photo chosen in Pages CMS (photos.json). Without it the page shows a placeholder. */
  file?: PhotoFile
  /** Varies the pattern drawn on the placeholder. */
  seed: number
}

export const photos = {
  interior: { label: 'Wnętrze kancelarii', seed: 1.2, file: files.interior },
  portrait: { label: 'Portret notariusza', seed: 3.4, file: files.portrait },
  entrance: { label: 'Wejście do kancelarii', seed: 5.1, file: files.entrance },
  town: { label: 'Olecko, widok na jezioro lub rynek', seed: 0.3, file: files.town },
} satisfies Record<string, PhotoSlot>
