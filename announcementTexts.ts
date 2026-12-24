import { Marked } from 'marked'
import type { Plugin } from 'vite'
import { t } from './src/lib/text.ts'

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

const markdown = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    // The page title is h1 and the announcement title h2.
    heading({ tokens, depth }) {
      const level = Math.min(depth + 2, 6)
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`
    },
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens)
      if (/^(\/(?!\/)|#|mailto:|tel:)/i.test(href)) return `<a href="${escape(href)}">${text}</a>`
      if (/^https?:\/\//i.test(href)) return `<a href="${escape(href)}" target="_blank" rel="noreferrer">${text}</a>`
      return text
    },
    // HTML tags typed in the editor are left out, only their text and line breaks stay.
    html({ text }) {
      return text
        .split(/<br\s*\/?>/i)
        .map((part) => escape(part.replace(/<[^>]*>/g, '')))
        .join('<br>')
    },
    image: ({ text }) => escape(text),
  },
})

/**
 * Joins the short and the further text of each announcement and converts them to HTML, so visitors do not
 * download a converter.
 */
export function announcementTexts(): Plugin {
  return {
    name: 'announcement-texts',
    enforce: 'pre',
    transform: {
      filter: { id: /\/src\/content\/announcements\/[^/]+\.json$/ },
      handler(code) {
        const { intro, text, ...saved } = JSON.parse(code)
        const short = t((intro ?? '').replace(/\s+/g, ' ').trim())
        const further = markdown.parse(t(text ?? ''), { async: false })
        const html = short ? `<p>${escape(short)}</p>\n${further}` : further
        const plain = html
          .replace(/<[^>]*>/g, ' ')
          .replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity])
          .replace(/ +([.,;:!?)])/g, '$1')
          .replace(/[ \n]+/g, ' ')
          .trim()
        return { code: JSON.stringify({ ...saved, intro: short, html, plain }), map: null }
      },
    },
  }
}
