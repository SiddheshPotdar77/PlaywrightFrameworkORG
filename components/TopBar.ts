
// Import Playwright Locator and Page types.
import type { Locator, Page } from '@playwright/test';

// Import the reusable BasePage class.
import { BasePage } from '../pages/BasePage.js';

// Represent the reusable OrangeHRM top navigation bar.
export class TopBar extends BasePage {
  // Encapsulate top bar locators.
  private readonly userDropdown: Locator;
  private readonly logoutOption: Locator;

  // Initialize the page and top bar locators.
  constructor(page: Page) {
    super(page);

    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutOption = page.getByRole('menuitem', {
      name: 'Logout',
    });
  }

  // Open the user dropdown menu.
  async openUserMenu(): Promise<void> {
    await this.click(this.userDropdown);
  }

  // Log out from OrangeHRM.
  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.logoutOption);
  }

  // Verify that the user dropdown is visible.
  async verifyUserMenuVisible(): Promise<void> {
    await this.verifyVisible(this.userDropdown);
  }
}
