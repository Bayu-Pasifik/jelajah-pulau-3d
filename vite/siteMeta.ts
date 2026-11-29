import type { HtmlTagDescriptor, Plugin } from 'vite'
import content from '../src/data/destinations.json' with { type: 'json' }

const meta = (key: 'name' | 'property', id: string, value: string): HtmlTagDescriptor => ({
  tag: 'meta',
  attrs: { [key]: id, content: value },
  injectTo: 'head',
})

const link = (rel: string, attrs: Record<string, string>): HtmlTagDescriptor => ({
  tag: 'link',
  attrs: { rel, ...attrs },
  injectTo: 'head',
})

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

/** Fills index.html from the content file so no site text is hardcoded. */
export function siteMeta(): Plugin {
  const { title, tagline, description, url, themeColor } = content.site
  const heading = `${title} | ${tagline}`

  const tags = [
    meta('name', 'description', description),
    meta('name', 'theme-color', themeColor),
    link('icon', { type: 'image/svg+xml', href: './favicon.svg' }),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'id_ID'),
    meta('property', 'og:title', heading),
    meta('property', 'og:description', description),
    meta('name', 'twitter:card', 'summary_large_image'),
  ]

  // Link previews need absolute addresses, so these wait for the real domain.
  if (url) {
    const image = new URL('og.jpg', url).href
    tags.push(
      link('canonical', { href: url }),
      meta('property', 'og:url', url),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
    )
  }

  return {
    name: 'site-meta',
    transformIndexHtml: (html) => ({
      html: html.replace('%SITE_TITLE%', escapeHtml(heading)),
      tags,
    }),
  }
}
