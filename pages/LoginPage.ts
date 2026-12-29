
// Import Playwright Locator and Page types.
import type { Locator, Page } from '@playwright/test';

// Import the reusable BasePage class.
import { BasePage } from './BasePage.js';

// Import the centralized Winston logger.
import { logger } from '../utils/logger.js';

// Represent the OrangeHRM login page.
export class LoginPage extends BasePage {
  // Encapsulate OrangeHRM login page locators.
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly loginErrorMessage: Locator;
  private readonly usernameRequiredMessage: Locator;
  private readonly passwordRequiredMessage: Locator;
  private readonly companyLogo: Locator;

  // Initialize the page and its locators.
  constructor(page: Page) {
    super(page);

    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginErrorMessage = page.locator('.oxd-alert-content-text');

    this.usernameRequiredMessage = page
      .locator('.oxd-input-group')
      .filter({ has: this.usernameInput })
      .locator('.oxd-input-field-error-message');

    this.passwordRequiredMessage = page
      .locator('.oxd-input-group')
      .filter({ has: this.passwordInput })
      .locator('.oxd-input-field-error-message');

    this.companyLogo = page.locator('img[alt="company-branding"]');
  }

  // Verify username field visibility.
  async verifyUsernameField(): Promise<void> {
    await this.verifyVisible(this.usernameInput);
  }

  // Enter the OrangeHRM username.
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  // Enter the OrangeHRM password.
  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  // Click the OrangeHRM login button.
  async clickLogin(): Promise<void> {
    await this.click(this.loginButton);
  }

  // Perform the complete login workflow.
  async login(username: string, password: string): Promise<void> {
    logger.info('LoginPage: Starting login workflow');

    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();

    logger.info('LoginPage: Login form submitted');
  }

  // Verify that the company logo is visible.
  async verifyCompanyLogo(): Promise<void> {
    await this.verifyVisible(this.companyLogo);
  }

  // Verify that the login error message is visible and correct.
  async verifyLoginError(expectedMessage: string): Promise<void> {
    await this.verifyVisible(this.loginErrorMessage);
    await this.verifyText(this.loginErrorMessage, expectedMessage);
  }

  // Verify username required-field validation.
  async verifyUsernameRequired(): Promise<void> {
    await this.verifyText(this.usernameRequiredMessage, 'Required');
  }

  // Verify password required-field validation.
  async verifyPasswordRequired(): Promise<void> {
    await this.verifyText(this.passwordRequiredMessage, 'Required');
  }

  // Verify that the login page is ready.
  async verifyLoginPage(): Promise<void> {
    await this.verifyURL(/\/auth\/login/);
    await this.verifyVisible(this.usernameInput);
    await this.verifyVisible(this.passwordInput);
    await this.verifyVisible(this.loginButton);
  }

  // Read login error only when it is visible.
  async getLoginErrorMessage(): Promise<string | null> {
    if (await this.loginErrorMessage.isVisible()) {
      return await this.loginErrorMessage.textContent();
    }

    return null;
  }
}
