import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

// Define the PIM page class.
export class PIMPage extends BasePage {
  // Define PIM page locators.
  readonly pimMenu: Locator;
  readonly employeeListTitle: Locator;
  readonly addEmployeeButton: Locator;
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly employeeTable: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;
  readonly successMessage: Locator;

  // Initialize page locators.
  constructor(page: Page) {
    super(page);

    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.employeeListTitle = page.getByRole('heading', {
      name: 'Employee Information',
    });
    this.addEmployeeButton = page.getByRole('button', { name: 'Add' });
    this.employeeNameInput = page
      .locator('input[placeholder="Type for hints..."]')
      .first();
    this.employeeIdInput = page.locator('.oxd-input').nth(2);
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.employeeTable = page.locator('.oxd-table');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successMessage = page.locator('.oxd-toast-content-text');
  }

  // Open the PIM module.
  async openPIMModule(): Promise<void> {
    await this.pimMenu.click();
  }

  // Verify the employee list page.
  async verifyEmployeeListPage(): Promise<void> {
    await expect(this.employeeListTitle).toBeVisible();
  }

  // Search employees by name.
  async searchEmployeeByName(employeeName: string): Promise<void> {
    await this.employeeNameInput.fill(employeeName);
    await this.searchButton.click();
  }

  // Search employees by ID.
  async searchEmployeeById(employeeId: string): Promise<void> {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }

  // Open the add employee form.
  async openAddEmployeeForm(): Promise<void> {
    await this.addEmployeeButton.click();
  }

  // Add a new employee.
  async addEmployee(
    firstName: string,
    middleName: string,
    lastName: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }

  // Verify the success message.
  async verifySuccessMessage(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
  }
}
