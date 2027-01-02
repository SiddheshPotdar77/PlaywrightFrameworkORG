// Import custom Playwright test.
import { test } from '../../fixtures/baseFixture.js';

// Import centralized Winston logger.
import { logger } from '../../utils/logger.js';

// Group all OrangeHRM dashboard test cases.
test.describe('OrangeHRM - Dashboard Module', () => {
  // Open the authenticated dashboard before every test.
  test.beforeEach(async ({ dashboardPage }) => {
    logger.info('Dashboard Module: Opening authenticated dashboard');

    await dashboardPage.navigate('/web/index.php/dashboard/index');

    await dashboardPage.verifyDashboardPage();

    logger.info('Dashboard Module: Dashboard loaded successfully');
  });

  // Log test execution status after every test.
  test.afterEach(async ({page}, testInfo) => {
  // Log test execution status after every test.
  logger.info(
    `Dashboard Module | Status: ${testInfo.status} | Test: ${testInfo.title} | Duration: ${testInfo.duration}ms`,
  );
  void page
});

  // TC01 - Verify dashboard page.
  test('TC01 - Verify dashboard page @smoke @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Verify dashboard heading', async () => {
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

  // TC05 - Verify user profile dropdown.
  test('TC05 - Verify user profile dropdown @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Open user profile dropdown', async () => {
      await dashboardPage.openProfileDropdown();
    });

    await test.step('Verify profile dropdown visibility', async () => {
      await dashboardPage.verifyProfileDropdown();
    });
  });

  // TC06 - Verify profile dropdown options.
  test('TC06 - Verify profile dropdown options @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Open user profile dropdown', async () => {
      await dashboardPage.openProfileDropdown();
    });

    await test.step('Verify profile dropdown options', async () => {
      await dashboardPage.verifyProfileDropdownOptions();
    });
  });

  // TC07 - Verify PIM navigation.
  test('TC07 - Verify PIM navigation @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Navigate to PIM module', async () => {
      await dashboardPage.navigateToPIM();
    });

    await test.step('Verify PIM page heading', async () => {
      await dashboardPage.verifyPIMPage();
    });
  });

  // TC08 - Verify Leave navigation.
  test('TC08 - Verify Leave navigation @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Navigate to Leave module', async () => {
      await dashboardPage.navigateToLeave();
    });

    await test.step('Verify Leave page heading', async () => {
      await dashboardPage.verifyLeavePage();
    });
  });

  // TC09 - Verify dashboard widgets.
  test('TC09 - Verify dashboard widgets @regression', async ({
    dashboardPage,
  }) => {
    await test.step('Verify dashboard widgets visibility', async () => {
      await dashboardPage.verifyDashboardWidgets();
    });
  });

  // TC10 - Verify browser back navigation.
test('TC10 - Verify browser back navigation @regression', async ({
  dashboardPage,
  page,
}) => {
  await test.step('Navigate to Admin module', async () => {
    logger.info(`Current URL before Admin: ${page.url()}`);

    await dashboardPage.sideMenu.clickMenuItem('Admin');

    logger.info(`Current URL after Admin click: ${page.url()}`);

    await dashboardPage.verifyURL(/admin\/viewSystemUsers/);
  });

  await test.step('Navigate back to dashboard', async () => {
    await page.goBack();

    await dashboardPage.verifyDashboardPage();
  });
});
});
