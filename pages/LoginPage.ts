// Import Playwright assertion and Locator/Page types.
import { expect, type Locator, type Page } from '@playwright/test';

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

  // Verify password field visibility.
  async verifyPasswordField(): Promise<void> {
    await this.verifyVisible(this.passwordInput);
  }

  // Verify login button visibility.
  async verifyLoginButton(): Promise<void> {
    await this.verifyVisible(this.loginButton);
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

  // Perform login using the Enter key.
  async loginUsingEnterKey(username: string, password: string): Promise<void> {
    logger.info('LoginPage: Starting login using Enter key');

    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.passwordInput.press('Enter');

    logger.info('LoginPage: Login submitted using Enter key');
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

  // Verify that the password input is masked.
  async verifyPasswordIsMasked(): Promise<void> {
    await expect(this.passwordInput).toHaveAttribute('type', 'password');
  }

  // Verify that the login page is ready.
  async verifyLoginPage(): Promise<void> {
    await this.verifyURL(/\/auth\/login/);
    await this.verifyUsernameField();
    await this.verifyPasswordField();
    await this.verifyLoginButton();
  }

  // Read login error message when visible.
  async getLoginErrorMessage(): Promise<string | null> {
    if (!(await this.loginErrorMessage.isVisible())) {
      return null;
    }

    return (await this.loginErrorMessage.textContent())?.trim() ?? null;
  }
}
