
// Import Playwright Locator and Page types.
import type { Locator, Page } from '@playwright/test';

// Import the reusable BasePage class.
import { BasePage } from '../pages/BasePage.js';

// Represent the reusable OrangeHRM side navigation menu.
export class SideMenu extends BasePage {
  // Encapsulate side menu locators.
  private readonly menuItems: Locator;
  private readonly searchInput: Locator;

  // Initialize side menu locators.
  constructor(page: Page) {
    super(page);

    this.menuItems = page.locator('.oxd-main-menu-item');
    this.searchInput = page.getByPlaceholder('Search');
  }

  // Search for a menu item.
  async searchMenuItem(menuName: string): Promise<void> {
    await this.fill(this.searchInput, menuName);
  }

  // Click a menu item by its visible name.
  async clickMenuItem(menuName: string): Promise<void> {
    await this.click(
      this.menuItems.filter({ hasText: menuName }),
    );
  }

  // Verify that a menu item is visible.
  async verifyMenuItemVisible(menuName: string): Promise<void> {
    await this.verifyVisible(
      this.menuItems.filter({ hasText: menuName }),
    );
  }

  // Return the total number of matching menu items.
  async getMenuItemCount(): Promise<number> {
    return await this.menuItems.count();
  }
}
