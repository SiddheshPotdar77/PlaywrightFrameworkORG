
// Import Playwright types and expect.
import { expect, type Locator, type Page } from '@playwright/test';

// Import the centralized Winston logger.
import { logger } from '../utils/logger.js';

// Create a reusable parent class for all page objects.
export class BasePage {
  // Encapsulate the browser page for child classes.
  protected readonly page: Page;

  // Initialize the browser page.
  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a URL and handle navigation failures.
  async navigate(url: string): Promise<void> {
    try {
      await this.page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 45000,
      });
    } catch (error: unknown) {
      // Log the original navigation error.
      if (error instanceof Error) {
        logger.error(`BasePage: Navigation failed for URL: ${url}`, error);
      } else {
        logger.error(`BasePage: Navigation failed: ${String(error)}`);
      }

      // Rethrow the error with additional context.
      throw new Error(`BasePage: Failed to navigate to ${url}.`, {
        cause: error,
      });
    }
  }

  // Return the current page URL.
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  // Click any locator and handle unexpected errors.
  async click(locator: Locator): Promise<void> {
    try {
      await locator.click();
    } catch (error: unknown) {
      // Log the original click error.
      if (error instanceof Error) {
        logger.error('BasePage: Click operation failed', error);
      } else {
        logger.error(`BasePage: Click operation failed: ${String(error)}`);
      }

      // Rethrow the error with additional context.
      throw new Error('BasePage: Failed to click the element.', {
        cause: error,
      });
    }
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
