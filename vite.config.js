// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // API routes
      '/api': {
        target: 'http://localhost:3000',  // <-- match server.js PORT
        changeOrigin: true,
      },
      // Optional: if you call these from the frontend
      '/auth': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/me': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/logout': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
