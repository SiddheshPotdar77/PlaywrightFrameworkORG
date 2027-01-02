
import { test, expect } from '../../fixtures/apiFixture.js';
import { PIMPage } from '../../pages/PIMPage.js';

// API-driven UI integration test suite.
test.describe('Employee API and UI Workflow', () => {
  test('TC01 - Create OrangeHRM employee using API test data', async ({
    page,
    employeeApi,
  }) => {
    // Step 1: Fetch employee data from API.
    const apiEmployee = await employeeApi.getEmployeeById(1);

    // Extract first and last names.
    const [firstName, ...lastNameParts] = apiEmployee.name.split(' ');
    const lastName = lastNameParts.join(' ') || 'Test';

    // Step 2: Navigate to authenticated dashboard.
    await page.goto('/web/index.php/dashboard/index');

    // Verify dashboard navigation.
    await expect(page).toHaveURL(/dashboard\/index/);

    // Step 3: Initialize PIM Page Object.
    const pimPage = new PIMPage(page);

    // Step 4: Open PIM module.
    await pimPage.openPIMModule();

    // Verify employee list page.
    await pimPage.verifyEmployeeListPage();

    // Step 5: Open Add Employee form.
    await pimPage.openAddEmployeeForm();

    // Step 6: Create employee using API data.
    await pimPage.addEmployee(firstName, '', lastName);

    // Step 7: Verify successful employee creation.
    await pimPage.verifySuccessMessage();

    expect(firstName).toBeTruthy();
    expect(lastName).toBeTruthy();
  });

 // Verify employee creation and search using API test data.
test('TC02 - Create and search employee using API test data', async ({
  page,
  employeeApi,
}) => {
  // Step 1: Fetch employee data from API.
  const apiEmployee = await employeeApi.getEmployeeById(2);

  // Extract first and last names.
  const [firstName, ...lastNameParts] = apiEmployee.name.split(' ');
  const lastName = lastNameParts.join(' ') || 'Test';

  // Step 2: Navigate to authenticated dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Step 3: Initialize PIM Page Object.
  const pimPage = new PIMPage(page);

  // Step 4: Open PIM module.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Step 5: Create the employee.
  await pimPage.openAddEmployeeForm();
  await pimPage.addEmployee(firstName, '', lastName);
  await pimPage.verifySuccessMessage();

  // Step 6: Return to employee list.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Step 7: Search the newly created employee.
  await pimPage.searchEmployeeByName(`${firstName} ${lastName}`);

  // Step 8: Verify employee in search results.
  await pimPage.verifyEmployeeInTable(firstName);
});

// Verify employee creation and search using generated Employee ID.
test('TC03 - Search employee using generated Employee ID', async ({
  page,
  employeeApi,
}) => {
  // Step 1: Fetch employee data from API.
  const apiEmployee = await employeeApi.getEmployeeById(3);

  // Extract employee first and last names.
  const [firstName, ...lastNameParts] = apiEmployee.name.split(' ');
  const lastName = lastNameParts.join(' ') || 'Test';

  // Step 2: Navigate to authenticated dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Step 3: Initialize PIM Page Object.
  const pimPage = new PIMPage(page);

  // Step 4: Open PIM module.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Step 5: Create employee.
  await pimPage.openAddEmployeeForm();
  await pimPage.addEmployee(firstName, '', lastName);

  // Step 6: Verify successful creation.
  await pimPage.verifySuccessMessage();

  // Step 7: Capture generated Employee ID.
  const employeeId = await pimPage.getCreatedEmployeeId();

  // Verify generated ID is not empty.
  expect(employeeId).toBeTruthy();

  // Step 8: Navigate to employee list.
   await pimPage.openEmployeeListPage();

  // Step 9: Search employee using generated ID.
  await pimPage.searchEmployeeById(employeeId);

  // Step 10: Verify employee appears in search results.
  await pimPage.verifyEmployeeInTable(firstName);
});

// Verify employee details after successful creation.
test('TC04 - Verify created employee details', async ({
  page,
  employeeApi,
}) => {
  // Step 1: Fetch employee data from API.
  const apiEmployee = await employeeApi.getEmployeeById(4);

  // Extract first and last names.
  const [firstName, ...lastNameParts] = apiEmployee.name.split(' ');
  const lastName = lastNameParts.join(' ') || 'Test';

  // Step 2: Navigate to authenticated dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Step 3: Initialize PIM Page Object.
  const pimPage = new PIMPage(page);

  // Step 4: Open PIM module.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Step 5: Create employee.
  await pimPage.openAddEmployeeForm();
  await pimPage.addEmployee(firstName, '', lastName);

  // Step 6: Verify save confirmation.
  await pimPage.verifySuccessMessage();

  // Step 7: Capture generated Employee ID.
  const employeeId = await pimPage.getCreatedEmployeeId();

  // Step 8: Verify saved employee details.
  await pimPage.verifyCreatedEmployeeDetails(
    firstName,
    lastName,
    employeeId,
  );

  // Step 9: Verify Employee ID is not empty.
  expect(employeeId).toBeTruthy();
});

// Verify mandatory field validation during employee creation.
test('TC05 - Verify required field validation', async ({ page }) => {
  // Step 1: Navigate to authenticated dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Step 2: Initialize PIM Page Object.
  const pimPage = new PIMPage(page);

  // Step 3: Open PIM module.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Step 4: Open Add Employee form.
  await pimPage.openAddEmployeeForm();

  // Step 5: Submit the form without entering mandatory fields.
  await pimPage.saveButton.click();

  // Step 6: Verify required field validation messages.
  await pimPage.verifyRequiredFieldErrors();
});

// Verify Reset button clears employee search filters.
test('TC06 - Verify employee search filters reset', async ({ page }) => {
  // Navigate to authenticated dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Initialize PIM Page Object.
  const pimPage = new PIMPage(page);

  // Open PIM module.
  await pimPage.openPIMModule();
  await pimPage.verifyEmployeeListPage();

  // Enter sample search criteria.
  await pimPage.employeeNameInput.fill('Test Employee');
  await pimPage.employeeIdInput.fill('12345');

  // Click Reset button.
  await pimPage.resetButton.click();

  // Verify both search fields are cleared.
  await pimPage.verifySearchFiltersCleared();
});

// TC07 - Verify employee search with an invalid Employee ID.
test('TC07 - Search employee using invalid Employee ID', async ({
  page,
}) => {
  // Create PIM page object.
  const pimPage = new PIMPage(page);

  // Navigate to OrangeHRM dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Open PIM module.
  await pimPage.openPIMModule();

  // Open employee list page.
  await pimPage.openEmployeeListPage();

  // Search using an invalid Employee ID.
  await pimPage.searchEmployeeById('99999999');

  // Verify no employee records are displayed.
  await pimPage.verifyNoRecordsFound();
});

// TC08 - Search employee using a non-existing name.
test('TC08 - Search employee using non-existing name', async ({ page }) => {
  const pimPage = new PIMPage(page);

  await page.goto('/web/index.php/dashboard/index');
  await pimPage.openPIMModule();
  await pimPage.openEmployeeListPage();

  await pimPage.searchEmployeeByUnmatchedName(
    'ZZZ_NonExisting_Employee_999',
  );

  await pimPage.verifyNoRecordsFound();
});

// TC09 - Verify employee details using Employee ID.
test('TC09 - Verify employee details using Employee ID', async ({ page }) => {
  const pimPage = new PIMPage(page);

  const firstName = 'Integration';
  const lastName = `Search${Date.now()}`;

  // Navigate to dashboard.
  await page.goto('/web/index.php/dashboard/index');

  // Open PIM and add employee.
  await pimPage.openPIMModule();
  await pimPage.openAddEmployeeForm();

  // Create a uniquely named employee.
  await pimPage.addEmployee(firstName, '', lastName);
  await pimPage.verifySuccessMessage();

  // Capture generated Employee ID.
  const employeeId = await pimPage.getCreatedEmployeeId();
  console.log('Created Employee ID:', employeeId);
  console.log('Created Employee Name:', `${firstName} ${lastName}`);
  expect(employeeId).toBeTruthy();

 

  // Open employee list and search by generated ID.
  await pimPage.openEmployeeListPage();
  await pimPage.searchEmployeeById(employeeId);
  console.log('Search result:', await page.locator('.oxd-table').innerText());

  // Verify the matching employee record.
  await expect(page.locator('.oxd-table-row').filter({
    hasText: employeeId,
  })).toContainText(firstName);

  await expect(page.locator('.oxd-table-row').filter({
    hasText: employeeId,
  })).toContainText(lastName);
});

});
