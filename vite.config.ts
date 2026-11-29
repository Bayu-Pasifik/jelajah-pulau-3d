import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import content from './src/data/destinations.json' with { type: 'json' }

/** Fills index.html from the content file so no site text is hardcoded. */
function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replace('%SITE_TITLE%', content.site.title),
  }
}

export default defineConfig({
  // Relative paths so dist/ works from any folder on shared hosting.
  base: './',
  plugins: [react(), siteMeta()],
  build: {
    // three gets its own cacheable chunk; it is larger than the default 500 kB warning by itself.
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }] },
      },
    },
  },
})
