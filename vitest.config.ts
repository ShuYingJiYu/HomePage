/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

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
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    exclude: ['node_modules', 'dist', '.idea', '.git', '.cache'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        'dist/',
        '**/*.d.ts',
        '**/*.config.{js,ts}',
        '**/coverage/**'
      ],
      thresholds: {
        global: {
          branches: 70,
          functions: 70,
          lines: 70,
          statements: 70
        }
      }
    },
    testTimeout: 30000, // 30 seconds for API tests
    hookTimeout: 30000
  },
  define: {
    'import.meta.env.VITE_GITHUB_TOKEN': JSON.stringify(process.env.VITE_GITHUB_TOKEN),
    'import.meta.env.VITE_GITHUB_ORG': JSON.stringify(process.env.VITE_GITHUB_ORG),
    'import.meta.env.VITE_GITHUB_USER': JSON.stringify(process.env.VITE_GITHUB_USER),
  }
})