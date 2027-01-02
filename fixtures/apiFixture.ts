
// Import Playwright test.
import { test as base } from '@playwright/test';

// Import reusable Employee API service.
import { EmployeeApi } from '../api/EmployeeApi.js';

// Define custom API fixture types.
type ApiFixtures = {
  employeeApi: EmployeeApi;
};

// Extend Playwright with custom API fixtures.
export const test = base.extend<ApiFixtures>({
  employeeApi: async ({ request }, use) => {
    // Initialize Employee API service.
    const employeeApi = new EmployeeApi(request);

    // Share API service with test cases.
    await use(employeeApi);
  },
});



// Export Playwright expect.
export { expect } from '@playwright/test';
