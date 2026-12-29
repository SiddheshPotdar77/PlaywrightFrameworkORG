// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import boundary test data.
import { boundaryTestData } from '../../test-data/boundaryTestData.js';

// Group boundary test cases.
test.describe('Boundary Test Data Validation', () => {

  // TC01 - Verify empty value.
  test('TC01 - Verify empty value @regression', async () => {
    expect(boundaryTestData.boundary.emptyValue).toBe('');
  });

  // TC02 - Verify minimum length.
  test('TC02 - Verify minimum length @regression', async () => {
    expect(boundaryTestData.boundary.minimumLength).toHaveLength(1);
  });

  // TC03 - Verify maximum length.
  test('TC03 - Verify maximum length @regression', async () => {
    expect(boundaryTestData.boundary.maximumLength).toHaveLength(50);
  });

  // TC04 - Verify long input.
  test('TC04 - Verify long input @regression', async () => {
    expect(boundaryTestData.boundary.longValue).toHaveLength(1000);
  });
});