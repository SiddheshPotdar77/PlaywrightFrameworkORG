
// Import Playwright expect for API response validation.
import { expect } from '@playwright/test';

// Import Playwright types only.
import type {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';

// Create a reusable API client for HTTP operations.
export class BaseApiClient {
  // Store the Playwright API request context.
  constructor(protected readonly request: APIRequestContext) {}

  // Send a GET request.
  async get(endpoint: string): Promise<APIResponse> {
    return this.request.get(endpoint);
  }

  // Send a POST request.
  async post(
    endpoint: string,
    data: unknown,
  ): Promise<APIResponse> {
    return this.request.post(endpoint, { data });
  }

  // Send a PUT request.
  async put(
    endpoint: string,
    data: unknown,
  ): Promise<APIResponse> {
    return this.request.put(endpoint, { data });
  }

  // Send a PATCH request.
  async patch(
    endpoint: string,
    data: unknown,
  ): Promise<APIResponse> {
    return this.request.patch(endpoint, { data });
  }

  // Send a DELETE request.
  async delete(endpoint: string): Promise<APIResponse> {
    return this.request.delete(endpoint);
  }

  // Verify the expected HTTP response status.
  async verifyStatus(
    response: APIResponse,
    expectedStatus: number,
  ): Promise<void> {
    expect(
      response.status(),
      `Expected HTTP status ${expectedStatus}, but received ${response.status()} (${response.statusText()}).`,
    ).toBe(expectedStatus);
  }
}
