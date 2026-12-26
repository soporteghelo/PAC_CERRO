import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/personal': {
        target: 'https://docs.google.com',
        changeOrigin: true,
        followRedirects: true,
        rewrite: () => '/spreadsheets/d/e/2PACX-1vTrKyssGrBF69UdCUULbIQDN2DzHQuB8Dz0Dh8zNy3VWLvrESD1hlKNZ3AMMqwYKufcEd2ZGdVgfHpg/pub?output=xlsx',
      },
      '/api/data': {
        target: 'https://docs.google.com',
        changeOrigin: true,
        followRedirects: true,
        rewrite: () => '/spreadsheets/d/e/2PACX-1vQCJhNPq2aP810i1ImC_dwin3aw4nombiCFJriN1U56ACjV5y_WLFbdXJHy6To2LMd6URNggBwqjqEz/pub?output=xlsx',
      }
    }
  }
})
