
// Import Playwright types and expect.
import { expect, type Locator, type Page } from '@playwright/test';

// Create a reusable parent class for all page objects.
export class BasePage {
  // Encapsulate the browser page for child classes.
  protected readonly page: Page;

  // Initialize the browser page.
  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a URL and wait for the DOM to load.
async navigate(url: string): Promise<void> {
   await this.page.goto(url, {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });
}

  // Return the current page URL.
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  // Click any locator.
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  // Enter text into any input field.
  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  // Clear an input field.
  async clear(locator: Locator): Promise<void> {
    await locator.clear();
  }

  // Read text from a locator.
  async getText(locator: Locator): Promise<string | null> {
    return locator.textContent();
  }

  // Verify that an element is visible.
  async verifyVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  // Verify that an element is hidden.
  async verifyHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  // Verify the expected text.
  async verifyText(
    locator: Locator,
    expectedText: string,
  ): Promise<void> {
    await expect(locator).toHaveText(expectedText);
  }

  // Verify the expected URL.
  async verifyURL(expectedURL: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedURL);
  }

  // Navigate back to the previous page.
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  // Reload the current page.
  async reload(): Promise<void> {
    await this.page.reload();
  }
}
