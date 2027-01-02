
// Import Playwright expect for API response validation.
import { expect } from '@playwright/test';

// Import Playwright types only.
import type {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';

// Define reusable API request options.
type ApiRequestOptions = {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
};

// Create a reusable API client for HTTP operations.
export class BaseApiClient {
  // Store the Playwright API request context.
  constructor(protected readonly request: APIRequestContext) {}

  // Send a GET request with optional headers and query parameters.
  async get(
    endpoint: string,
    options?: ApiRequestOptions,
  ): Promise<APIResponse> {
    return this.request.get(endpoint, options);
  }

  // Send a POST request.
  async post(
    endpoint: string,
    data: unknown,
    options?: ApiRequestOptions,
  ): Promise<APIResponse> {
    return this.request.post(endpoint, {
      data,
      ...options,
    });
  }

  // Send a PUT request.
  async put(
    endpoint: string,
    data: unknown,
    options?: ApiRequestOptions,
  ): Promise<APIResponse> {
    return this.request.put(endpoint, {
      data,
      ...options,
    });
  }

  // Send a PATCH request.
  async patch(
    endpoint: string,
    data: unknown,
    options?: ApiRequestOptions,
  ): Promise<APIResponse> {
    return this.request.patch(endpoint, {
      data,
      ...options,
    });
  }

  // Send a DELETE request.
  async delete(
    endpoint: string,
    options?: ApiRequestOptions,
  ): Promise<APIResponse> {
    return this.request.delete(endpoint, options);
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


 // Retrieve cookies for a specific URL.
async getCookies(url: string) {
  return this.request.cookies(url);
}

  // Set cookies in the API request context.
  async setCookies(
    cookies: Array<{
      name: string;
      value: string;
      url: string;
    }>,
  ): Promise<void> {
    await this.request.addCookies(cookies);
  }

  // Clear all cookies from the API request context.
  async clearCookies(): Promise<void> {
    await this.request.clearCookies();
  }


}
