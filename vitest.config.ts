import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/__tests__/**/*.test.ts', 'tests/**/*.test.ts'],
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/**/*.ts'],
      exclude: [
        'src/**/__tests__/**',
        'src/__fixtures__/**',
        'src/**/index.ts',
        'src/**/*.d.ts',
      ],
      thresholds: {
        'src/permissions/**': { lines: 90, functions: 90, branches: 90, statements: 90 },
        'src/sod/**': { lines: 90, functions: 90, branches: 90, statements: 90 },
        'src/state-machines/**': { lines: 90, functions: 90, branches: 90, statements: 90 },
      },
    },
  },
});
