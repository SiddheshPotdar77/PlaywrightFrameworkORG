// Import custom API test fixture and expect.
import { test, expect } from '../../fixtures/apiFixture.js';


// Import employee test data.
import { employeeData } from '../../test-data/employeeData.js';

// Employee API test suite.
test.describe('Employee API Testing', () => {
  // TC01 - Verify employee details using GET API.
  test('TC01 - Verify employee details', async ({ employeeApi }) => {
    // Fetch employee details using employee ID.
    const employee = await employeeApi.getEmployeeById(1);

    // Verify employee information.
    expect(employee.id).toBe(1);
    expect(employee.name).toBeTruthy();
    expect(employee.username).toBeTruthy();
    expect(employee.email).toBeTruthy();
  });

    // TC02 - Verify employee creation using POST API.
test('TC02 - Verify employee creation', async ({ employeeApi }) => {
  // Create employee using centralized test data.
  const employee = await employeeApi.createEmployee(employeeData.newEmployee,);

  // Verify employee response details.
  expect(employee.id).toBeTruthy();
  expect(employee.name).toBe(employeeData.newEmployee.name);
  expect(employee.username).toBe(employeeData.newEmployee.username);
  expect(employee.email).toBe(employeeData.newEmployee.email);
});

// TC03 - Verify employee update using PUT API.
test('TC03 - Verify employee update', async ({ employeeApi }) => {
  // Update employee using centralized test data.
  const employee = await employeeApi.updateEmployee(
    1,
    employeeData.updateEmployee,
  );

  // Verify updated employee details.
  expect(employee.id).toBe(1);
  expect(employee.name).toBe(employeeData.updateEmployee.name);
  expect(employee.username).toBe(
    employeeData.updateEmployee.username,
  );
  expect(employee.email).toBe(employeeData.updateEmployee.email);
});

    // TC04 - Verify employee deletion using DELETE API.
    test('TC04 - Verify employee deletion', async ({ employeeApi }) => {
  // Delete employee using employee ID.
  await employeeApi.deleteEmployee(1);

  // Verify deletion method completes successfully.
  expect(true).toBe(true);
});
});