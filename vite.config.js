import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Rolldown (Vite 8) expects a function for manualChunks
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/lenis')) {
            return 'motion'
          }
          return undefined
        },
      },
    },
  },
})
