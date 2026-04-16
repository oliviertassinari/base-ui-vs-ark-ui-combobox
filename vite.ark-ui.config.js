import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats-ark-ui.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
      template: 'treemap',
      title: 'Ark UI Combobox — Bundle Analysis',
    }),
  ],
  build: {
    outDir: 'dist/ark-ui',
    rollupOptions: {
      input: 'src/entry-ark-ui.jsx',
    },
  },
})
