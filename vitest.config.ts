import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  // Exclude node_modules and .next from Vite's file watcher.
  // This is the correct Vite-level config (not inside `test`),
  // and prevents Vitest's watcher from fighting Next.js HMR and hammering disk.
  server: {
    watch: {
      ignored: ['**/node_modules/**', '**/.next/**'],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['__tests__/**/*.test.ts', '__tests__/**/*.test.tsx'],
    testTimeout: 10_000,
    hookTimeout: 10_000,
    // Run tests in isolated subprocesses so jsdom/node env doesn't
    // bleed into Next.js's module space.
    pool: 'forks',
  },
})

