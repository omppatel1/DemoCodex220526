// @ts-check
const fs = require('fs');
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

// Load local .env values for developer machines. GitHub Actions injects secrets
// directly through the workflow env block, so this is skipped in CI.
function loadLocalEnv() {
  if (process.env.CI) {
    return;
  }

  const envPath = path.resolve(__dirname, '.env');

  if (!fs.existsSync(envPath)) {
    return;
  }

  const envFile = fs.readFileSync(envPath, 'utf8');

  for (const line of envFile.split(/\r?\n/)) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf('=');

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    const value = trimmedLine.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, '');

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadLocalEnv();

module.exports = defineConfig({
  testDir: './tests',
  // Test timeout covers the full test body. Keep it generous for CI, but low
  // enough to fail fast when the site or network is unavailable.
  timeout: 45 * 1000,
  expect: {
    timeout: 10 * 1000
  },
  // Avoid committing accidental test.only calls.
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Retries are useful in CI because the suite targets a public demo site.
  retries: process.env.CI ? 2 : 0,
  // One worker keeps remote runs stable against shared or rate-limited test environments.
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  use: {
    // BASE_URL should be configured as a GitHub secret for remote execution.
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
