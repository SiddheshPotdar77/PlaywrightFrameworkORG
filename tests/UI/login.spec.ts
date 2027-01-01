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
  });

  // Execute after every test case.
  test.afterEach(async (_, testInfo) => {
    logger.info(
      `Test Status: ${testInfo.status} | Test: ${testInfo.title} | Duration: ${testInfo.duration}ms`,
    );
  });

  // TC01 - Verify login page.
  test('TC01 - Verify login page @smoke @regression', async ({ loginPage }) => {
    await test.step('Verify login page and fields', async () => {
      await loginPage.verifyLoginPage();
    });
  });

  // TC02 - Verify company logo.
  test('TC02 - Verify company logo @smoke @regression', async ({
    loginPage,
  }) => {
    await test.step('Verify company logo visibility', async () => {
      await loginPage.verifyCompanyLogo();
    });
  });

  // TC03 - Verify valid login.
  test('TC03 - Verify valid login @smoke @regression', async ({
    loginPage,
    page,
  }) => {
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
  test('TC04 - Verify invalid username @sanity @regression', async ({
    loginPage,
  }) => {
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

  // TC07 - Verify invalid password.
  test('TC07 - Verify invalid password @sanity @regression', async ({
    loginPage,
  }) => {
    await test.step('Login with invalid password', async () => {
      await loginPage.login(
        loginTestData.invalidPassword.username,
        loginTestData.invalidPassword.password,
      );
    });

    await test.step('Verify invalid credentials message', async () => {
      await loginPage.verifyLoginError(
        loginTestData.invalidPassword.expectedMessage,
      );
    });
  });

  // TC08 - Verify invalid username and password.
  test('TC08 - Verify invalid credentials @regression', async ({
    loginPage,
  }) => {
    await test.step('Login with invalid credentials', async () => {
      await loginPage.login(
        loginTestData.invalidCredentials.username,
        loginTestData.invalidCredentials.password,
      );
    });

    await test.step('Verify invalid credentials message', async () => {
      await loginPage.verifyLoginError(
        loginTestData.invalidCredentials.expectedMessage,
      );
    });
  });

  // TC09 - Verify empty username and password.
  test('TC09 - Verify empty credentials @regression', async ({ loginPage }) => {
    await test.step('Submit login with empty credentials', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Verify required-field validation', async () => {
      await loginPage.verifyUsernameRequired();
      await loginPage.verifyPasswordRequired();
    });
  });

  // TC10 - Verify password masking.
  test('TC10 - Verify password masking @regression', async ({ loginPage }) => {
    await test.step('Verify password input type', async () => {
      await loginPage.verifyPasswordIsMasked();
    });
  });

  // TC14 - Verify login using Enter key.
  test('TC14 - Verify login using Enter key @smoke @regression', async ({
    loginPage,
    page,
  }) => {
    await test.step('Login using Enter key', async () => {
      await loginPage.loginUsingEnterKey(
        loginTestData.validCredentials.username,
        loginTestData.validCredentials.password,
      );
    });

    await test.step('Verify successful dashboard navigation', async () => {
      await expect(page).toHaveURL(/dashboard/);
    });
  });
});
