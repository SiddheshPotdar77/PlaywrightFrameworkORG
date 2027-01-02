// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import reusable database client.
import { BaseDBClient } from '../../utils/BaseDBClient.js';

// Create database connection test suite.
test.describe('PostgreSQL Database Connection', () => {
  // Verify PostgreSQL database connectivity.
  test('TC01 - Verify database connection', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query('SELECT NOW() AS current_time');

      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].current_time).toBeTruthy();
    } finally {
      await dbClient.close();
    }
  });
});