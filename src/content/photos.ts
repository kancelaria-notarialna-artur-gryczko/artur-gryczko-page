import files, { type PhotoFile } from 'virtual:photos'

export type PhotoSlot = {
  /** What the photo shows, used as the alt text. */
  label: string
  /** The photo chosen in Pages CMS (photos.json). Without it the page leaves the photo out. */
  file?: PhotoFile
}

export const interiorPhoto: PhotoSlot = { label: 'Wnętrze kancelarii', file: files.interior }
