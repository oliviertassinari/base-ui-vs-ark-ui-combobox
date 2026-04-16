import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats-base-ui.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
      template: 'treemap',
      title: 'Base UI Combobox — Bundle Analysis',
    }),
  ],
  build: {
    outDir: 'dist/base-ui',
    rollupOptions: {
      input: 'src/entry-base-ui.jsx',
    },
  },
})
