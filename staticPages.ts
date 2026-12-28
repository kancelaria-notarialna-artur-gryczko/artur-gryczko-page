import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Plugin } from 'vite'
import { office } from './src/content/office.ts'
import { pageMeta, paths, type PageKey } from './src/content/pages.ts'
import { site } from './src/content/site.ts'
import { officeData } from './src/content/structuredData.ts'

/** Where vite.config.ts puts the app that src/prerender.tsx makes for the build. */
export const PRERENDER_FOLDER = 'node_modules/.prerender'

/** The exports of src/prerender.tsx. */
type Prerender = { render: (path: string) => Promise<string>; newsUntil?: string }

const ROOT = '<div id="root"></div>'

/** Pages that describe the office to search engines, besides showing its address and hours to visitors. */
const pagesWithOfficeData: PageKey[] = ['home', 'contact']

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
}

function withMeta(html: string, title: string, description: string): string {
  return html
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start: string) => start + escape(description))
}

/**
 * GitHub Pages has no server-side routing, so every page gets its own HTML file. It has the whole text, also
 * for readers that do not run JavaScript, and the app then takes it over (see main.tsx).
 * 404.html starts the app for unknown addresses, which then shows the "not found" page.
 */
export function staticPages(): Plugin {
  let root = ''

  return {
    name: 'static-pages',
    enforce: 'post',
    applyToEnvironment: ({ name }) => name === 'client',

    configResolved(config) {
      root = config.root
    },

    transformIndexHtml() {
      if (site.visibleInSearchEngines) return []
      return [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' }, injectTo: 'head' }]
    },

    async generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('index.html is missing from the build')
      const html = String(index.source)
      if (!html.includes(ROOT)) throw new Error(`index.html has no ${ROOT}`)
      const { render, newsUntil }: Prerender = await import(
        pathToFileURL(join(root, PRERENDER_FOLDER, 'prerender.js')).href
      )
      const pages = Object.keys(paths) as PageKey[]

      for (const key of pages) {
        const { title, description } = pageMeta[key]
        const content = await render(paths[key])
        let source = withMeta(html, title ? `${title} | ${office.name}` : office.name, description)
          .replace(ROOT, () => `<div id="root">${content}</div>`)
        if (newsUntil) source = source.replace('<html ', `<html data-news-until="${newsUntil}" `)
        if (pagesWithOfficeData.includes(key)) source = source.replace('</head>', () => `${officeData()}</head>`)
        if (key === 'home') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${paths[key].slice(1)}.html`, source })
      }
      const notFound = `${ROOT}<noscript>${await render('/404')}</noscript>`
      this.emitFile({ type: 'asset', fileName: '404.html', source: html.replace(ROOT, () => notFound) })

      if (site.visibleInSearchEngines) {
        const urls = pages.map((key) => `  <url><loc>${site.url}${paths[key]}</loc></url>`)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        })
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
        })
      }
    },
  }
}
