// Import Playwright Page and Locator types.
import { expect, type Locator, type Page } from '@playwright/test';

// Import reusable BasePage.
import { BasePage } from './BasePage.js';

// Import reusable components.
import { TopBar } from '../components/TopBar.js';
import { SideMenu } from '../components/SideMenu.js';

// Represent the OrangeHRM Dashboard page.
export class DashboardPage extends BasePage {
  // Encapsulate dashboard locators.
  private readonly dashboardHeader: Locator;
  private readonly profileDropdown: Locator;
  private readonly profileMenu: Locator;
  private readonly profileMenuOptions: Locator;
  private readonly timeAtWorkWidget: Locator;
  private readonly myActionsWidget: Locator;
  private readonly quickLaunchWidget: Locator;
  private readonly buzzWidget: Locator;
  private readonly pimHeader: Locator;
  private readonly leaveHeader: Locator;

  // Declare reusable component objects.
  readonly topBar: TopBar;
  readonly sideMenu: SideMenu;

  // Initialize dashboard and component objects.
  constructor(page: Page) {
    super(page);

    this.dashboardHeader = page.getByRole('heading', {
      name: 'Dashboard',
      exact: true,
    });

    this.pimHeader = page.getByRole('heading', {
      name: 'PIM',
      exact: true,
    });

    this.leaveHeader = page.getByRole('heading', {
      name: 'Leave',
      exact: true,
    });

    this.profileDropdown = page.locator('.oxd-userdropdown-tab');
    this.profileMenu = page.locator('.oxd-dropdown-menu');
    this.profileMenuOptions = this.profileMenu.locator('a');
    this.timeAtWorkWidget = page.getByText('Time at Work', { exact: true });
    this.myActionsWidget = page.getByText('My Actions', { exact: true });
    this.quickLaunchWidget = page.getByText('Quick Launch', { exact: true });
    this.buzzWidget = page.getByText('Buzz Latest Posts', { exact: true });

    // Composition: DashboardPage contains TopBar and SideMenu objects.
    this.topBar = new TopBar(page);
    this.sideMenu = new SideMenu(page);
  }

  // Verify dashboard heading visibility.
  async verifyDashboardHeader(): Promise<void> {
    await this.verifyVisible(this.dashboardHeader);
  }

  // Verify that the dashboard page is displayed.
  async verifyDashboardPage(): Promise<void> {
    await this.verifyURL(/\/dashboard\/index/);
    await this.verifyDashboardHeader();
  }

  // Open the user profile dropdown.
  async openProfileDropdown(): Promise<void> {
    await this.click(this.profileDropdown);
    await this.verifyVisible(this.profileMenu);
  }

  // Verify profile dropdown options.
  async verifyProfileDropdownOptions(): Promise<void> {
    await this.verifyVisible(this.profileMenu);

    await expect(this.profileMenuOptions).toContainText([
      'About',
      'Support',
      'Change Password',
      'Logout',
    ]);
  }

  // Navigate to the PIM module.
  async navigateToPIM(): Promise<void> {
    await this.sideMenu.clickMenuItem('PIM');
    await this.verifyURL(/\/pim\/viewEmployeeList/);
  }

  // Navigate to the Leave module.
  async navigateToLeave(): Promise<void> {
    await this.sideMenu.clickMenuItem('Leave');
    await this.verifyURL(/\/leave\/viewLeaveList/);
  }

  // Verify dashboard widgets visibility.
  async verifyDashboardWidgets(): Promise<void> {
    await this.verifyVisible(this.timeAtWorkWidget);
    await this.verifyVisible(this.myActionsWidget);
    await this.verifyVisible(this.quickLaunchWidget);
    await this.verifyVisible(this.buzzWidget);
  }
  // Verify user profile dropdown visibility.
  async verifyProfileDropdown(): Promise<void> {
    await this.verifyVisible(this.profileMenu);
  }

  // Verify PIM page heading.
  async verifyPIMPage(): Promise<void> {
    await this.verifyURL(/\/pim\/viewEmployeeList/);
    await this.verifyVisible(this.pimHeader);
  }

  // Verify Leave page heading.
  async verifyLeavePage(): Promise<void> {
    await this.verifyURL(/\/leave\/viewLeaveList/);
    await this.verifyVisible(this.leaveHeader);
  }
}
