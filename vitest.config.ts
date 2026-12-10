import { defineConfig } from 'vitest/config';

/**
 * Globals are ON so the copied Jest tests run WITHOUT touching a single
 * assertion body. Environment is node: this package has no DOM and no IO.
 */
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/__tests__/**/*.test.ts', 'tests/**/*.test.ts'],
    restoreMocks: true,
  },
});
