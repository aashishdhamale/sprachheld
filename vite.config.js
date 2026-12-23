import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, open: false },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
          // Mock exams travel with the exam pages, which are loaded on demand.
          if (id.includes('/src/content/exams')) return 'exams'
          if (id.includes('/src/content/')) return 'content'
        },
      },
    },
  },
})
