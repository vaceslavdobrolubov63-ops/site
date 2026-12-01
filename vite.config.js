import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  build: { assetsInlineLimit: 0 },
  experimental: {
    renderBuiltUrl(filename, { hostType, type }) {
      if (hostType === 'js' && type === 'asset') return './' + filename
      return { relative: true }
    },
  },
  plugins: [react()],
})
