// Import Playwright test.
import { test, expect } from '@playwright/test';

// Import reusable Faker utility.
import { FakerUtils } from '../../utils/fakerUtils.js';

// Group Faker utility test cases.
test.describe('Faker Utility Module', () => {

  // TC01 - Verify dynamic user data generation.
  test('TC01 - Generate dynamic user data @sanity', async () => {

    await test.step('Generate random user details', async () => {
      const firstName = FakerUtils.getFirstName();
      const lastName = FakerUtils.getLastName();
      const email = FakerUtils.getEmail();
      const username = FakerUtils.getUsername();

      console.log('First Name:', firstName);
      console.log('Last Name:', lastName);
      console.log('Email:', email);
      console.log('Username:', username);

      // Verify generated values are not empty.
      expect(firstName).not.toBe('');
      expect(lastName).not.toBe('');
      expect(email).toContain('@');
      expect(username).not.toBe('');
    });
  });
});