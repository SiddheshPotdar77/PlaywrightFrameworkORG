// Import custom Playwright fixtures.
import { test } from '../../fixtures/baseFixture.js';

// Import reusable login test data.
import { loginTestData } from '../../test-data/loginData.js';

// Define multiple invalid login scenarios.
const invalidLoginScenarios = [
  loginTestData.invalidUsername,
  loginTestData.invalidPassword,
  loginTestData.invalidCredentials,
];

// Group data-driven login tests.
test.describe('Data-Driven Login Tests', () => {

  // Execute before every test case.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate('/web/index.php/auth/login');
    await loginPage.verifyLoginPage();
    await loginPage.verifyUsernameField();
  });

  // Execute after every test case.
  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status === 'passed') {
      console.log(`PASSED: ${testInfo.title}`);
    } else {
      console.error(`FAILED: ${testInfo.title}`);
    }
  });

  // Execute the same scenario with different data sets.
  for (const [index, scenario] of invalidLoginScenarios.entries()) {

    test(`TC${String(index + 1).padStart(2, '0')} - Verify invalid login scenario ${index + 1} @regression`, async ({ loginPage }) => {

      await test.step('Submit login using test data', async () => {
        await loginPage.login(
          scenario.username,
          scenario.password,
        );
      });

      await test.step('Verify invalid credentials message', async () => {
        await loginPage.verifyLoginError(scenario.expectedMessage);
      });
    });
  }
});
