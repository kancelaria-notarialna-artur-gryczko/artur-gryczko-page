export type PhotoSlot = {
  /** What the photo should show. Displayed on the placeholder and used as the alt text. */
  label: string
  /** Path under `public/`, for example `/photos/portret.jpg`. Leave out to show the placeholder. */
  src?: string
  /** Varies the pattern drawn on the placeholder. */
  seed: number
}

export const photos = {
  interior: { label: 'Wnętrze kancelarii', seed: 1.2 },
  portrait: { label: 'Portret notariusza', seed: 3.4 },
  entrance: { label: 'Wejście do kancelarii', seed: 5.1 },
  town: { label: 'Olecko, widok na jezioro lub rynek', seed: 0.3 },
} satisfies Record<string, PhotoSlot>
