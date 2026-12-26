import { defineConfig, devices } from '@playwright/test';

// npm run build, then npm test. The tests use the finished site, not the development version.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: 'http://localhost:3123' },
  webServer: { command: 'npx next start -p 3123', url: 'http://localhost:3123', reuseExistingServer: false },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
  ],
});
