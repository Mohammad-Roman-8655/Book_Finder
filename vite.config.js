import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy local /openlibrary/* to the real Open Library API to avoid CORS in development
    proxy: {
      '/openlibrary': {
        target: 'https://openlibrary.org',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/openlibrary/, ''),
      },
    },
  },
})