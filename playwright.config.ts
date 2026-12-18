import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const isCI = !!process.env.CI;
// Para testar um servidor já em execução (ex.: E2E_BASE_URL=http://localhost:3000).
const externalBaseUrl = process.env.E2E_BASE_URL;
// Build de produção por padrão: o `next dev` caía no meio da suíte. E2E_DEV=1 volta ao dev.
const useDev = !!process.env.E2E_DEV;
const serve = `pnpm start -p ${PORT}`;
// No CI o build já é um passo próprio.
const command = useDev ? `pnpm dev -p ${PORT}` : isCI ? serve : `pnpm build && ${serve}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: externalBaseUrl ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // Localmente reaproveita o Chrome instalado; no CI usa o Chromium do Playwright.
    channel: isCI ? undefined : 'chrome',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: externalBaseUrl
    ? undefined
    : {
        command,
        env: !isCI && !useDev ? { NEXT_DIST_DIR: '.next-e2e' } : {},
        url: `http://localhost:${PORT}/login`,
        // Na escrita, um servidor antigo poderia apontar para outra API (outro banco).
        reuseExistingServer: !isCI && !process.env.E2E_WRITE,
        timeout: 300_000,
      },
});
