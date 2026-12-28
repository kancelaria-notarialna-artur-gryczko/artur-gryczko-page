import files, { type PhotoFile } from 'virtual:photos'

export type PhotoSlot = {
  /** What the photo shows, used as the alt text. */
  label: string
  /** The photo chosen in Pages CMS (photos.json). Without it the page leaves the photo out. */
  file?: PhotoFile
}

/** Beside the name at the top of the home page. It only sets the mood, so screen readers skip it. */
export const heroPhoto: PhotoSlot = { label: '', file: files.hero }

export const interiorPhoto: PhotoSlot = { label: 'Wnętrze kancelarii', file: files.interior }
