
// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import authentication header utilities.
import {
  getAuthHeaders,
  getBearerTokenHeaders,
} from '../../utils/apiAuth.js';

// Group API authentication tests.
test.describe('API Authentication Tests', () => {
  // Verify Bearer token header generation.
  test('TC01 - Verify Bearer token authentication', async () => {
    const headers = getAuthHeaders('bearer', {
      token: 'test-token-123',
    });

    expect(headers.Authorization).toBe('Bearer test-token-123');
  });

  // Verify Basic authentication header generation.
  test('TC02 - Verify Basic authentication', async () => {
    const headers = getAuthHeaders('basic', {
      username: 'testuser',
      password: 'testpassword',
    });

    const encodedCredentials = Buffer.from(
      'testuser:testpassword',
    ).toString('base64');

    expect(headers.Authorization).toBe(
      `Basic ${encodedCredentials}`,
    );
  });

  // Verify API key header generation.
  test('TC03 - Verify API key authentication', async () => {
    const headers = getAuthHeaders('api-key', {
      apiKey: 'test-api-key',
    });

    expect(headers['x-api-key']).toBe('test-api-key');
  });

  // Verify missing Bearer token validation.
  test('TC04 - Verify missing Bearer token', async () => {
    expect(() =>
      getAuthHeaders('bearer', {}),
    ).toThrow('Bearer token is required.');
  });

  // Verify missing Basic credentials validation.
  test('TC05 - Verify missing Basic credentials', async () => {
    expect(() =>
      getAuthHeaders('basic', {}),
    ).toThrow('Username and password are required.');
  });

  // Verify missing API key validation.
  test('TC06 - Verify missing API key', async () => {
    expect(() =>
      getAuthHeaders('api-key', {}),
    ).toThrow('API key is required.');
  });

  // Verify empty Bearer token validation.
  test('TC07 - Verify empty Bearer token', async () => {
    expect(() =>
      getAuthHeaders('bearer', { token: '' }),
    ).toThrow('Bearer token is required.');
  });

  // Verify empty Basic username validation.
  test('TC08 - Verify empty Basic username', async () => {
    expect(() =>
      getAuthHeaders('basic', {
        username: '',
        password: 'testpassword',
      }),
    ).toThrow('Username and password are required.');
  });

  // Verify empty Basic password validation.
  test('TC09 - Verify empty Basic password', async () => {
    expect(() =>
      getAuthHeaders('basic', {
        username: 'testuser',
        password: '',
      }),
    ).toThrow('Username and password are required.');
  });

  // Verify empty API key validation.
  test('TC10 - Verify empty API key', async () => {
    expect(() =>
      getAuthHeaders('api-key', { apiKey: '' }),
    ).toThrow('API key is required.');
  });

  // Verify custom API key header name.
  test('TC11 - Verify custom API key header', async () => {
    const headers = getAuthHeaders('api-key', {
      apiKey: 'test-api-key',
      headerName: 'x-custom-api-key',
    });

    expect(headers['x-custom-api-key']).toBe('test-api-key');
  });

  // Verify missing API token configuration.
  test('TC12 - Verify missing API token configuration', async () => {
    expect(() => getBearerTokenHeaders()).toThrow(
      'API_TOKEN is not configured.',
    );
  });
});
