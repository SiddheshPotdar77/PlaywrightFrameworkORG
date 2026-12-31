
// Import custom Playwright test and expect.
import { test, expect } from '../../fixtures/baseFixture.js';

// Import centralized login test data.
import { loginTestData } from '../../test-data/loginData.js';

// Import the centralized Winston logger.
import { logger } from '../../utils/logger.js';

// Group all OrangeHRM login test cases.
test.describe('OrangeHRM - Login Module', () => {

  // Execute before every test case.
  test.beforeEach(async ({ loginPage }) => {
    logger.info('Opening OrangeHRM login page');

    await loginPage.navigate('/web/index.php/auth/login');
    await loginPage.verifyLoginPage();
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

  // TC01 - Verify login page.
  test('TC01 - Verify login page @smoke @regression', async ({ loginPage }) => {
    await test.step('Verify login page', async () => {
      await loginPage.verifyLoginPage();
    });
  });

  // TC02 - Verify company logo.
  test('TC02 - Verify company logo @smoke @regression', async ({ loginPage }) => {
    await test.step('Verify company logo visibility', async () => {
      await loginPage.verifyCompanyLogo();
    });
  });

  // TC03 - Verify valid login.
  test('TC03 - Verify valid login @smoke @regression', async ({ loginPage, page }) => {
    await test.step('Login with valid credentials', async () => {
      await loginPage.login(
        loginTestData.validCredentials.username,
        loginTestData.validCredentials.password,
      );
    });

    await test.step('Verify successful dashboard navigation', async () => {
      await expect(page).toHaveURL(/dashboard/);
    });
  });

  // TC04 - Verify invalid username.
  test('TC04 - Verify invalid username @sanity @regression', async ({ loginPage }) => {
    await test.step('Login with invalid username', async () => {
      await loginPage.login(
        loginTestData.invalidUsername.username,
        loginTestData.invalidUsername.password,
      );
    });

    await test.step('Verify invalid credentials message', async () => {
      await loginPage.verifyLoginError(
        loginTestData.invalidUsername.expectedMessage,
      );
    });
  });

  // TC05 - Verify empty username.
  test('TC05 - Verify empty username @regression', async ({ loginPage }) => {
    await test.step('Submit login with empty username', async () => {
      await loginPage.login(
        loginTestData.emptyUsername.username,
        loginTestData.emptyUsername.password,
      );
    });

    await test.step('Verify username required validation', async () => {
      await loginPage.verifyUsernameRequired();
    });
  });

  // TC06 - Verify empty password.
  test('TC06 - Verify empty password @regression', async ({ loginPage }) => {
    await test.step('Submit login with empty password', async () => {
      await loginPage.login(
        loginTestData.emptyPassword.username,
        loginTestData.emptyPassword.password,
      );
    });

    await test.step('Verify password required validation', async () => {
      await loginPage.verifyPasswordRequired();
    });
  });

});
