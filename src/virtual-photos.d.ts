/** Made by photoFiles.ts. */
declare module 'virtual:photos' {
  export type PhotoFile = { src: string; srcSet: string }
  const files: Partial<Record<string, PhotoFile>>
  export default files
}
