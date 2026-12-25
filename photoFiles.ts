import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { basename, join } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

const PHOTOS = 'src/content/photos.json'
const FOLDER = 'src/content/photos'
const WIDTHS = [640, 1280, 1920]

/**
 * Provides `virtual:photos`: the photos chosen in Pages CMS, made smaller for each screen size. This also
 * drops what cameras save along with a photo, such as the place where it was taken.
 */
export function photoFiles(): Plugin {
  let root = ''

  /** Saves the smaller versions and returns their paths. */
  async function resize(file: string): Promise<{ path: string; width: number }[]> {
    const original = await readFile(file)
    const folder = join(root, 'node_modules/.photos')
    await mkdir(folder, { recursive: true })
    const name = `${basename(file).replace(/\W+/g, '-')}-${createHash('sha256').update(original).digest('hex').slice(0, 8)}`
    const versions = await Promise.all(
      WIDTHS.map(async (limit) => {
        const { data, info } = await sharp(original)
          .rotate() // Applies the orientation saved by the camera.
          .resize({ width: limit, withoutEnlargement: true })
          .webp({ quality: 78 })
          .toBuffer({ resolveWithObject: true })
        const path = join(folder, `${name}-${info.width}.webp`)
        await writeFile(path, data)
        return { path, width: info.width }
      }),
    )
    // Small photos give the same width more than once.
    return versions.filter(({ width }, index) => versions.findIndex((other) => other.width === width) === index)
  }

  return {
    name: 'photo-files',

    configResolved(config) {
      root = config.root
    },

    resolveId(id) {
      if (id === 'virtual:photos') return '\0virtual:photos'
    },

    load: {
      filter: { id: /^\0virtual:photos$/ },
      async handler() {
        this.addWatchFile(join(root, PHOTOS))
        const chosen: Record<string, string | null> = JSON.parse(await readFile(join(root, PHOTOS), 'utf8'))
        const imports: string[] = []
        const photos: string[] = []

        for (const [slot, address] of Object.entries(chosen)) {
          if (!address) continue
          // Pages CMS saves "/photos/name.jpg" (see `media` in .pages.yml).
          const file = join(root, FOLDER, address.replace(/^\/photos\//, ''))
          try {
            const versions = await resize(file)
            const names = versions.map(({ path }) => {
              imports.push(`import photo${imports.length} from ${JSON.stringify(path)}`)
              return `photo${imports.length - 1}`
            })
            const sources = versions.map(({ width }, index) => `\${${names[index]}} ${width}w`)
            photos.push(`${JSON.stringify(slot)}: { src: ${names.at(-1)}, srcSet: \`${sources.join(', ')}\` }`)
          } catch (error) {
            // One bad photo must not stop other changes from being published. The page shows a placeholder.
            this.warn(`The photo ${address} was left out: ${error instanceof Error ? error.message : error}`)
          }
        }
        return `${imports.join('\n')}\nexport default { ${photos.join(', ')} }`
      },
    },
  }
}
