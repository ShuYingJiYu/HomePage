import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@/config', replacement: resolve(__dirname, './config') },
      { find: '@/scripts', replacement: resolve(__dirname, './scripts') },
      { find: '@/data', replacement: resolve(__dirname, './data') },
      { find: '@', replacement: resolve(__dirname, './src') },
    ],
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          i18n: ['react-i18next', 'i18next'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})