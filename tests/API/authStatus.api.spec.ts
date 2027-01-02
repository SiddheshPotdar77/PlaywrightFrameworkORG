
// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import Node.js HTTP server.
import { createServer } from 'node:http';

// Import Node.js server type.
import type { Server } from 'node:http';

// Store the mock API server.
let mockServer: Server;

// Store the mock API base URL.
let mockApiURL = '';

// Start the mock API before tests.
test.beforeAll(async () => {
  mockServer = createServer((req, res) => {
    // Return 401 for unauthorized requests.
    if (req.url === '/unauthorized') {
      res.writeHead(401, {
        'Content-Type': 'application/json',
      });

      res.end(JSON.stringify({
        message: 'Unauthorized',
      }));

      return;
    }

    // Return 403 for forbidden requests.
    if (req.url === '/forbidden') {
      res.writeHead(403, {
        'Content-Type': 'application/json',
      });

      res.end(JSON.stringify({
        message: 'Forbidden',
      }));

      return;
    }

    // Return 404 for unknown endpoints.
    res.writeHead(404, {
      'Content-Type': 'application/json',
    });

    res.end(JSON.stringify({
      message: 'Not Found',
    }));
  });

  // Start the server on an available local port.
  await new Promise<void>((resolve, reject) => {
    mockServer.once('error', reject);

    mockServer.listen(0, '127.0.0.1', () => {
      const address = mockServer.address();

      if (!address || typeof address === 'string') {
        reject(new Error('Unable to determine mock API port.'));
        return;
      }

      mockApiURL = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

// Stop the mock API after tests.
test.afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    mockServer.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
});

// Group HTTP authentication status tests.
test.describe('API Authentication Status Tests', () => {
  // Verify HTTP 401 Unauthorized response.
  test('TC01 - Verify HTTP 401 Unauthorized', async ({ request }) => {
    const response = await request.get(
      `${mockApiURL}/unauthorized`,
    );

    expect(response.status()).toBe(401);
    expect(await response.json()).toEqual({
      message: 'Unauthorized',
    });
  });

  // Verify HTTP 403 Forbidden response.
  test('TC02 - Verify HTTP 403 Forbidden', async ({ request }) => {
    const response = await request.get(
      `${mockApiURL}/forbidden`,
    );

    expect(response.status()).toBe(403);
    expect(await response.json()).toEqual({
      message: 'Forbidden',
    });
  });
});
