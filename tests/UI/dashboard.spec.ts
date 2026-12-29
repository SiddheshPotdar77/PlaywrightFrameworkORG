
// Import custom Playwright test.
import { test } from '../../fixtures/baseFixture.js';

// Import login test data.
import { loginTestData } from '../../test-data/loginData.js';

// Import the centralized Winston logger.
import { logger } from '../../utils/logger.js';

// Group all OrangeHRM dashboard test cases.
test.describe('OrangeHRM - Dashboard Module', () => {

  // Execute before every test case.
  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    logger.info('Opening OrangeHRM login page');

    await loginPage.navigate('/web/index.php/auth/login');
    await loginPage.verifyLoginPage();

    // Login with valid credentials before dashboard testing.
    logger.info('Logging in with valid credentials');

    await loginPage.login(
      loginTestData.validCredentials.username,
      loginTestData.validCredentials.password,
    );

    // Verify successful login before executing dashboard tests.
    await dashboardPage.verifyDashboardPage();
  });

  // Execute after every test case.
  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status === 'passed') {
      logger.info(
        `PASSED: ${testInfo.title} | Duration: ${testInfo.duration}ms`,
      );
    } else {
      logger.error(
        `FAILED: ${testInfo.title} | Status: ${testInfo.status ?? 'unknown'} | Duration: ${testInfo.duration}ms`,
      );
    }
  });

  // TC01 - Verify dashboard page.
  test('TC01 - Verify dashboard page @smoke @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Verify dashboard visibility', async () => {
      await dashboardPage.verifyDashboardPage();
    });
  });

  // TC02 - Verify side menu.
  test('TC02 - Verify side menu @smoke @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Verify Admin menu visibility', async () => {
      await dashboardPage.sideMenu.verifyMenuItemVisible('Admin');
    });
  });

  // TC03 - Verify Admin navigation.
  test('TC03 - Verify Admin navigation @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Navigate to Admin module', async () => {
      await dashboardPage.sideMenu.clickMenuItem('Admin');
    });

    await test.step('Verify Admin page URL', async () => {
      await dashboardPage.verifyURL(/admin\/viewSystemUsers/);
    });
  });

  // TC04 - Verify logout.
  test('TC04 - Verify logout @smoke @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Logout from OrangeHRM', async () => {
      await dashboardPage.topBar.logout();
    });

    await test.step('Verify login page after logout', async () => {
      await dashboardPage.verifyURL(/auth\/login/);
    });
  });

});
