import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// './' lets the finished site work at any address, also in a sub-folder like GitHub Pages uses.
export default defineConfig({
  base: './',
  plugins: [react()],
  // Wait until a file is fully saved before showing it; a half-saved one leaves the page blank.
  server: { watch: { awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 30 }, ignored: ['**/art/scene.html', '**/dist/**'] } },
  build: { rollupOptions: { input: { main: 'index.html', privacy: 'privacy.html' } } },
})
