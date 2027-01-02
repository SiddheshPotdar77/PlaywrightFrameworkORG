import { env } from '../config/env.js';
// Define supported API authentication types.
export type AuthType = 'bearer' | 'basic' | 'api-key';

// Define authentication credentials.
export interface AuthCredentials {
  token?: string;
  username?: string;
  password?: string;
  apiKey?: string;
  headerName?: string;
}

// Generate authentication headers.
export function getAuthHeaders(
  authType: AuthType,
  credentials: AuthCredentials,
): Record<string, string> {
  switch (authType) {
    case 'bearer': {
      if (!credentials.token) {
        throw new Error('Bearer token is required.');
      }

      return {
        Authorization: `Bearer ${credentials.token}`,
      };
    }

    case 'basic': {
      if (!credentials.username || !credentials.password) {
        throw new Error('Username and password are required.');
      }

      const encodedCredentials = Buffer.from(
        `${credentials.username}:${credentials.password}`,
      ).toString('base64');

      return {
        Authorization: `Basic ${encodedCredentials}`,
      };
    }

    case 'api-key': {
      if (!credentials.apiKey) {
        throw new Error('API key is required.');
      }

      const headerName = credentials.headerName ?? 'x-api-key';

      return {
        [headerName]: credentials.apiKey,
      };
    }
  }
}

// Generate Bearer authentication headers using environment token.
export function getBearerTokenHeaders(): Record<string, string> {
  if (!env.apiToken) {
    throw new Error('API_TOKEN is not configured.');
  }

  return getAuthHeaders('bearer', {
    token: env.apiToken,
  });
}
