import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.js';

// Configure Playwright test execution.
export default defineConfig({
  // Set the maximum duration for each test.
  timeout: 60000,

  // Define the test directory.
  testDir: './tests',

  // Execute once before the complete test run.
  //globalSetup: './global-setup/globalSetup.ts',

  // Execute once after the complete test run.
  //globalTeardown: './global-teardown/globalTeardown.ts',

  // Keep parallel execution disabled until test isolation is confirmed.
  fullyParallel: true,

  // Prevent accidental test.only execution in CI.
  forbidOnly: Boolean(process.env.CI),

  // Retry failed tests only in CI.
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI for stable execution.
  workers: process.env.CI ? 2 : '50%',

  // Store test execution artifacts.
  outputDir: './test-results',

  // Configure assertion timeout.
  expect: {
    timeout: 10000,
  },

  // Configure test reporters.
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright'],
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
    // Execute authentication setup before authenticated tests.
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
    },

    // Execute authenticated tests using saved browser state.
    {
      name: 'chromium',
      dependencies: ['setup'],
      testIgnore: ['**/auth.setup.ts', '**/login.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },

    // Execute login tests without authentication.
    {
      name: 'chromium-unauthenticated',
      testMatch: '**/login.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
