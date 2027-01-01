// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import the OrangeHRM LoginPage.
import { LoginPage } from '../pages/LoginPage.js';

// Import centralized login test data.
import { loginTestData } from '../test-data/loginData.js';

// Define the authentication setup.
test('Authenticate OrangeHRM user', async ({ page }) => {
  // Initialize the LoginPage object.
  const loginPage = new LoginPage(page);

  // Open the OrangeHRM login page.
  await loginPage.navigate('/web/index.php/auth/login');

  // Login using valid credentials.
  await loginPage.login(
    loginTestData.validCredentials.username,
    loginTestData.validCredentials.password,
  );

  // Verify successful dashboard navigation.
  await expect(page).toHaveURL(/dashboard/);

  // Verify the dashboard is fully visible.
  await expect(
    page.getByRole('heading', { name: 'Dashboard', exact: true }),
  ).toBeVisible();

  // Save the authenticated browser state.
  await page.context().storageState({
    path: 'playwright/.auth/user.json',
  });
});
