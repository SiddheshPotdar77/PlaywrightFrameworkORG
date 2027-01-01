import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { logger } from '../utils/logger.js';

// Define reusable application fixtures.
type AppFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<AppFixtures>({
  // Initialize LoginPage fixture.
  loginPage: async ({ page }, use) => {
    logger.debug('Initializing LoginPage fixture');

    await use(new LoginPage(page));

    logger.debug('LoginPage fixture teardown completed');
  },

  // Initialize DashboardPage fixture.
  dashboardPage: async ({ page }, use) => {
    logger.debug('Initializing DashboardPage fixture');

    await use(new DashboardPage(page));

    logger.debug('DashboardPage fixture teardown completed');
  },
});

export { expect };
