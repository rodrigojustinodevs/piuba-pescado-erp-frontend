import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'app/**/*.test.ts', 'proxy.test.ts'],
    // Componentes e hooks React rodam em jsdom; o resto continua em node.
    environmentMatchGlobs: [['src/**/*.test.tsx', 'jsdom']],
    exclude: ['node_modules', '.next', 'e2e'],
    env: { TZ: 'America/Sao_Paulo' },
    coverage: { provider: 'v8', include: ['src/**/*.ts', 'proxy.ts'] },
  },
});
