// Import Playwright Page and Locator types.
import type { Locator, Page } from '@playwright/test';

// Import reusable BasePage.
import { BasePage } from './BasePage.js';

// Import reusable components.
import { TopBar } from '../components/TopBar.js';
import { SideMenu } from '../components/SideMenu.js';

// Represent the OrangeHRM Dashboard page.
export class DashboardPage extends BasePage {
  // Encapsulate dashboard locator.
  private readonly dashboardHeader: Locator;

  // Declare reusable component objects.
  readonly topBar: TopBar;
  readonly sideMenu: SideMenu;

  // Initialize dashboard and component objects.
  constructor(page: Page) {
    super(page);

    this.dashboardHeader = page.getByRole('heading', {name: 'Dashboard',});

    // Composition: DashboardPage contains TopBar and SideMenu objects.
    this.topBar = new TopBar(page);
    this.sideMenu = new SideMenu(page);
  }

  // Verify that the dashboard page is displayed.
  async verifyDashboardPage(): Promise<void> {
    await this.verifyVisible(this.dashboardHeader);
  }
}
