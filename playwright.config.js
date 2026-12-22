import { defineConfig, devices } from '@playwright/test';

// Tests de bout en bout sur la version de développement (src/), servie localement.
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 180_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'tests/rapport', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4180', locale: 'fr-FR', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Edge'], channel: 'msedge' } }],
  webServer: { command: 'node scripts/serve.js src 4180', url: 'http://127.0.0.1:4180', reuseExistingServer: true }
});
