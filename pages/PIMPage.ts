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
  readonly createdEmployeeIdInput: Locator;
  readonly requiredFieldErrors: Locator;
  readonly noRecordsFoundMessage: Locator;

  // Initialize page locators.
  constructor(page: Page) {
    super(page);

    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.employeeListTitle = page.getByRole('heading', {
      name: 'Employee Information',
    });
    this.requiredFieldErrors = page.locator(
  '.oxd-input-field-error-message',
);
this.noRecordsFoundMessage = page.locator('span.oxd-text--span').filter({
  hasText: /^No Records Found$/,
});
    this.addEmployeeButton = page.getByRole('button', { name: 'Add' });
    this.employeeNameInput = page
      .locator('input[placeholder="Type for hints..."]')
      .first();
    this.employeeIdInput = page.locator('.oxd-input-group').filter({ has: page.getByText('Employee Id', { exact: true }) })
    .locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.employeeTable = page.locator('.oxd-table');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successMessage = page.getByText('Successfully Saved', {exact: true,});
    this.createdEmployeeIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
  }

  // Open the PIM module.
  async openPIMModule(): Promise<void> {
    await this.pimMenu.click();
  }

  // Verify the employee list page.
  async verifyEmployeeListPage(): Promise<void> {
    await expect(this.employeeListTitle).toBeVisible();
  }

  // Search employees by selecting the autocomplete suggestion.
  async searchEmployeeByName(employeeName: string): Promise<void> {
  await this.employeeNameInput.fill(employeeName);

  // Wait for the matching autocomplete suggestion.
  const employeeSuggestion = this.page
    .locator('.oxd-autocomplete-option')
    .filter({ hasText: employeeName })
    .first();

  await expect(employeeSuggestion).toBeVisible();

  // Select the matching employee.
  await employeeSuggestion.click();

  // Execute the employee search.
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

  // Verify employee save confirmation.
async verifySuccessMessage(): Promise<void> {
  await expect(this.successMessage).toBeVisible({
    timeout: 15000,
  });
}

  // Verify that the searched employee appears in the employee table.
  async verifyEmployeeInTable(employeeName: string): Promise<void> {
  await expect(this.employeeTable).toContainText(employeeName);
}

// Capture the generated Employee ID after employee creation.
async getCreatedEmployeeId(): Promise<string> {
  await expect(this.createdEmployeeIdInput).toBeVisible();

  return await this.createdEmployeeIdInput.inputValue();
}

// Search employees using the generated Employee ID.
async searchEmployeeById(employeeId: string): Promise<void> {
  await this.employeeIdInput.fill(employeeId);
  await this.searchButton.click();
}

// Navigate directly to the Employee List page.
async openEmployeeListPage(): Promise<void> {
  await this.page.goto('/web/index.php/pim/viewEmployeeList');
  await this.verifyEmployeeListPage();
}

// Verify employee details displayed after successful creation.
async verifyCreatedEmployeeDetails(
  firstName: string,
  lastName: string,
  employeeId: string,
): Promise<void> {
  await expect(this.firstNameInput).toHaveValue(firstName);
  await expect(this.lastNameInput).toHaveValue(lastName);
  await expect(this.createdEmployeeIdInput).toHaveValue(employeeId);
}

// Verify mandatory field validation messages.
async verifyRequiredFieldErrors(): Promise<void> {
  await expect(this.requiredFieldErrors).toHaveCount(2);
  await expect(this.requiredFieldErrors.first()).toHaveText('Required');
}

// Verify employee search filters are cleared.
async verifySearchFiltersCleared(): Promise<void> {
  await expect(this.employeeNameInput).toHaveValue('');
  await expect(this.employeeIdInput).toHaveValue('');
}

// Verify that no employee records are found.
async verifyNoRecordsFound(): Promise<void> {
  await expect(this.noRecordsFoundMessage).toBeVisible();
}

// Search employee using a name without selecting an autocomplete suggestion.
async searchEmployeeByUnmatchedName(employeeName: string): Promise<void> {
  await this.employeeNameInput.fill(employeeName);
  await this.searchButton.click();
}

// Verify employee name and ID are displayed in the search results.
async verifyEmployeeSearchDetails(
  employeeName: string,
  employeeId: string,
): Promise<void> {
  await expect(this.employeeTable).toContainText(employeeName);
  await expect(this.employeeTable).toContainText(employeeId);
}

}
