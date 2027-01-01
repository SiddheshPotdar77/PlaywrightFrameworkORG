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
  async verifyText(locator: Locator, expectedText: string): Promise<void> {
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

  // Get a locator inside an iframe.
  protected getFrameLocator(
    iframeSelector: string,
    elementSelector: string,
  ): Locator {
    return this.page.frameLocator(iframeSelector).locator(elementSelector);
  }

  // Fill an input inside an iframe.
  async fillFrameInput(
    iframeSelector: string,
    elementSelector: string,
    value: string,
  ): Promise<void> {
    await this.getFrameLocator(iframeSelector, elementSelector).fill(value);
  }

  // Click an element inside an iframe.
  async clickFrameElement(
    iframeSelector: string,
    elementSelector: string,
  ): Promise<void> {
    await this.getFrameLocator(iframeSelector, elementSelector).click();
  }

  // Verify text inside an iframe.
  async verifyFrameText(
    iframeSelector: string,
    elementSelector: string,
    expectedText: string,
  ): Promise<void> {
    await expect(
      this.getFrameLocator(iframeSelector, elementSelector),
    ).toHaveText(expectedText);
  }

  // Upload a file using an input element.
  async uploadFile(fileInputSelector: string, filePath: string): Promise<void> {
    await this.page.locator(fileInputSelector).setInputFiles(filePath);
  }

  // Wait for and capture a file download.
  async downloadFile(
    action: () => Promise<void>,
  ): Promise<import('@playwright/test').Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      action(),
    ]);

    return download;
  }

  // Capture and save a downloaded file.
  async saveDownloadedFile(
    action: () => Promise<void>,
    downloadPath: string,
  ): Promise<string> {
    const download = await this.downloadFile(action);

    // Save the downloaded file to the specified path.
    await download.saveAs(downloadPath);

    return downloadPath;
  }

  // Press a keyboard key on the page.
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  // Type text using keyboard input.
  async typeText(value: string): Promise<void> {
    await this.page.keyboard.type(value);
  }

  // Insert text into an element using keyboard input.
  async fillUsingKeyboard(locator: Locator, value: string): Promise<void> {
    await locator.click();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.type(value);
  }

  // Hover over an element.
  async hover(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  // Double-click an element.
  async doubleClick(selector: string): Promise<void> {
    await this.page.locator(selector).dblclick();
  }

  // Right-click an element.
  async rightClick(selector: string): Promise<void> {
    await this.page.locator(selector).click({ button: 'right' });
  }

  // Move the mouse to specific coordinates.
  async moveMouse(x: number, y: number): Promise<void> {
    await this.page.mouse.move(x, y);
  }

  // Scroll the mouse wheel.
  async scrollMouse(deltaX: number, deltaY: number): Promise<void> {
    await this.page.mouse.wheel(deltaX, deltaY);
  }

  // Drag an element to another element.
  async dragAndDrop(source: string, target: string): Promise<void> {
    await this.page.locator(source).dragTo(this.page.locator(target));
  }
}
