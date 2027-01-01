// Import custom Playwright test and expect.
import { test } from '../../fixtures/baseFixture.js';

// Import the centralized Winston logger.
import { logger } from '../../utils/logger.js';

// Group all OrangeHRM logout test cases.
test.describe('OrangeHRM - Logout Module', () => {
  // Open the authenticated dashboard before logout.
  test.beforeEach(async ({ dashboardPage }) => {
    logger.info('Opening authenticated dashboard');

    await dashboardPage.navigate('/web/index.php/dashboard/index');

    await dashboardPage.verifyDashboardPage();
  });

  // Log test execution status.
  test.afterEach(async (_, testInfo) => {
    logger.info(
      `Test Status: ${testInfo.status} | Test: ${testInfo.title} | Duration: ${testInfo.duration}ms`,
    );
  });

  // TC01 - Verify logout.
  test('TC01 - Verify logout @smoke @regression', async ({ dashboardPage }) => {
    await test.step('Logout from OrangeHRM', async () => {
      await dashboardPage.topBar.logout();
    });

    await test.step('Verify login page after logout', async () => {
      await dashboardPage.verifyURL(/auth\/login/);
    });
  });
});
