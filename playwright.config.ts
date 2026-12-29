
import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.js';

// Configure Playwright test execution.
export default defineConfig({
  // Set the maximum duration for each test.
  timeout: 60000,

  // Define the test directory.
  testDir: './tests',

  // Keep parallel execution disabled until test isolation is confirmed.
  fullyParallel: false,

  // Prevent accidental test.only execution in CI.
  forbidOnly: Boolean(process.env.CI),

  // Retry failed tests only in CI.
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI for stable execution.
  workers: process.env.CI ? 1 : undefined,

  // Store test execution artifacts.
  outputDir: './test-results',

  // Configure assertion timeout.
  expect: {
    timeout: 10000,
  },

  // Configure test reporters.
  reporter: [
    ['list'],
    ['html', { open: 'never' }], ['json', { outputFile: 'test-results/results.json' }], ['allure-playwright'],
  ],

  // Configure shared browser settings.
  use: {
    baseURL: env.baseURL,
    headless: true,
    navigationTimeout: 45000,

    // Capture screenshots only for failed tests.
    screenshot: 'only-on-failure',

    // Retain videos only for failed tests.
    video: 'retain-on-failure',

    // Retain traces only for failed tests.
    trace: 'retain-on-failure',
  },

  // Configure browser projects.
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
