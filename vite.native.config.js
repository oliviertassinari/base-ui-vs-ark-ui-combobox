import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats-native.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
      template: 'treemap',
      title: 'Native React Combobox — Bundle Analysis',
    }),
  ],
  build: {
    outDir: 'dist/native',
    rollupOptions: {
      input: 'src/entry-native.jsx',
    },
  },
})
