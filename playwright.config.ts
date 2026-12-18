import { defineConfig, devices } from '@playwright/test';

const isWindows = process.platform === 'win32';
const defaultServerCommand = isWindows ? 'npm.cmd run start' : 'npm run start';
const serverCommand = process.env.PLAYWRIGHT_SERVER_COMMAND || defaultServerCommand;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
        headless: true,
      },
    },
  ],
  webServer: {
    command: serverCommand,
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
