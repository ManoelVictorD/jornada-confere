import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 30000,
    hookTimeout: 30000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**'],
      thresholds: { statements: 85, branches: 81, functions: 91, lines: 90 },
    },
    
    include: ['tests/**/*.test.js'],
    environment: 'node',
  },
});
