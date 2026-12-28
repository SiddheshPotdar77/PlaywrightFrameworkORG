
// Import Playwright's base test and expect.
import { test as base, expect } from '@playwright/test';

// Import the OrangeHRM LoginPage.
import { LoginPage } from '../pages/LoginPage.js';

// Define custom fixture types.
type AppFixtures = {
  loginPage: LoginPage;
};

// Extend Playwright with the LoginPage fixture.
export const test = base.extend<AppFixtures>({
  // Create a fresh LoginPage instance for each test.
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },
});

// Export expect for assertions.
export { expect };
