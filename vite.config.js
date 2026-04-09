import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
      include: ['src/useBookingState.ts', 'src/apiService.ts', 'src/storageUtils.ts'],
    },
    // Performance Benchmark thresholds for tests
    testTimeout: 10000,
    hookTimeout: 10000,
  },
})
