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

  // TC05 - Verify GET API with non-existing employee ID.
test('TC05 - Verify GET API with non-existing employee ID', async ({
  employeeApi,
}) => {
  // Verify API rejects the request when employee does not exist.
  await expect(
    employeeApi.getEmployeeById(9999),
  ).rejects.toThrow(/Expected HTTP status 200, but received 404/);
});

  // TC06 - Verify GET API with invalid employee ID.
test('TC06 - Verify GET API with invalid employee ID', async ({
  employeeApi,
}) => {
  // Verify API rejects an invalid employee ID.
  await expect(
    employeeApi.getEmployeeById('abc' as unknown as number),
  ).rejects.toThrow();
});

// TC07 - Verify POST API response with missing employee fields.
test('TC07 - Verify POST API with missing mandatory fields', async ({
  employeeApi,
}) => {
  // Send an incomplete employee request.
  await expect(
    employeeApi.createEmployee({} as never),
  ).rejects.toThrow(/API response schema validation failed/);
});

  // TC08 - Verify PUT API with invalid employee data.
test('TC08 - Verify PUT API with invalid employee data', async ({
  employeeApi,
}) => {
  // Send an incomplete employee update request.
  await expect(
    employeeApi.updateEmployee(1, {} as never),
  ).rejects.toThrow(/API response schema validation failed/);
});

// TC09 - Verify DELETE API response for non-existing employee ID.
test('TC09 - Verify DELETE API response for non-existing employee ID', async ({
  employeeApi,
}) => {
  // Verify DELETE request completes successfully.
  await expect(
    employeeApi.deleteEmployee(9999),
  ).resolves.toBeUndefined();
});

 // TC10 - Verify GET request with query parameters.
  test('TC10 - Verify employee filtering using query parameters @regression', async ({
    employeeApi,
  }) => {
    // Fetch employees filtered by ID.
    const employees = await employeeApi.getEmployees({
      id: 1,
    });

    // Verify filtered employee details.
    expect(employees.length).toBeGreaterThan(0);
    expect(employees[0].id).toBe(1);
  });

  // TC11 - Verify GET API request with custom headers.
test('TC11 - Verify employee API with custom headers @regression', async ({
  employeeApi,
}) => {
  // Define custom request headers.
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  // Fetch employee using custom headers.
  const employee = await employeeApi.getEmployeeWithHeaders(1, headers);

  // Verify employee response.
  expect(employee.id).toBe(1);
  expect(employee.name).toBeTruthy();
});

// TC12 - Verify API cookie handling.
test('TC12 - Verify API cookie handling @regression', async ({
  employeeApi,
}) => {
  // Define a test cookie.
  const testCookie = {
    name: 'sessionId',
    value: 'test-session-123',
    url: 'https://jsonplaceholder.typicode.com',
  };

  // Add cookie to API request context.
  await employeeApi.setCookies([testCookie]);

  // Retrieve cookies for the API URL.
  const cookies = await employeeApi.getCookies(
    'https://jsonplaceholder.typicode.com',
  );

  // Verify cookie details.
  expect(cookies.some(
    (cookie) =>
      cookie.name === testCookie.name &&
      cookie.value === testCookie.value,
  )).toBe(true);

  // Clear cookies after validation.
  await employeeApi.clearCookies();

  // Verify cookies are cleared.
  const remainingCookies = await employeeApi.getCookies(
    'https://jsonplaceholder.typicode.com',
  );

  expect(
    remainingCookies.some((cookie) => cookie.name === testCookie.name),
  ).toBe(false);
});

// TC13 - Verify GET API using path parameter.
test('TC13 - Verify employee using path parameter @regression', async ({
  employeeApi,
}) => {
  // Fetch employee using employee ID in the URL path.
  const employee = await employeeApi.getEmployeeById(1);

  // Verify employee details.
  expect(employee.id).toBe(1);
  expect(employee.name).toBeTruthy();
});

// TC14 - Verify API response headers.
  test('TC14 - Verify API response headers @regression', async ({
    employeeApi,
  }) => {
    // Retrieve response headers.
    const headers = await employeeApi.getEmployeeResponseHeaders(1);

    // Verify response content type.
    expect(headers['content-type']).toContain('application/json');
  });

});