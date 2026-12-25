import type { Plugin } from 'vite'
import { office } from './src/content/office.ts'
import { pageMeta, paths, type PageKey } from './src/content/pages.ts'
import { site } from './src/content/site.ts'

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
}

function withMeta(html: string, title: string, description: string): string {
  return html
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start: string) => start + escape(description))
}

/**
 * GitHub Pages has no server-side routing, so every page gets its own HTML file.
 * 404.html starts the app for unknown addresses, which then shows the "not found" page.
 */
export function staticPages(): Plugin {
  return {
    name: 'static-pages',
    enforce: 'post',

    transformIndexHtml() {
      if (site.visibleInSearchEngines) return []
      return [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' }, injectTo: 'head' }]
    },

    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('index.html is missing from the build')
      const html = String(index.source)
      const pages = Object.keys(paths) as PageKey[]

      for (const key of pages) {
        const { title, description } = pageMeta[key]
        const source = withMeta(html, title ? `${title} | ${office.name}` : office.name, description)
        if (key === 'home') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${paths[key].slice(1)}.html`, source })
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: html })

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
