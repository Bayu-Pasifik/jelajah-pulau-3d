import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { siteMeta } from './vite/siteMeta'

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
