
// Import dotenv to load environment variables.
import dotenv from 'dotenv';

// Import Node.js path utility.
import path from 'node:path';

// Define supported test environments.
type TestEnvironment = 'qa' | 'uat';

// Read the selected environment.
const testEnv = process.env.TEST_ENV ?? 'qa';

// Validate the selected environment.
if (testEnv !== 'qa' && testEnv !== 'uat') {
  throw new Error(`Unsupported TEST_ENV: ${testEnv}`);
}

// Resolve the selected environment file.
const envPath = path.resolve(
  process.cwd(),
  'config',
  'environments',
  `${testEnv}.env`,
);

// Load environment variables from the selected file.
const result = dotenv.config({
  path: envPath,
  override: true,
});

// Handle environment file loading errors.
if (result.error) {
  throw new Error(`Unable to load environment file: ${envPath}`);
}

// Read mandatory environment variables.
function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value.trim();
}

// Read optional environment variables.
function getOptionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();

  return value || undefined;
}

// Validate and return application URLs.
function getRequiredUrl(name: string): string {
  const value = getRequiredEnv(name);

  try {
    const url = new URL(value);

    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error();
    }

    return url.toString();
  } catch {
    throw new Error(`Invalid URL configured for ${name}: ${value}`);
  }
}

// Export centralized application configuration.
export const env = {
  // Selected test environment.
  testEnv: testEnv as TestEnvironment,

  // UI application base URL.
  baseURL: getRequiredUrl('BASE_URL'),

  // API application base URL.
  apiBaseURL: getRequiredUrl('API_BASE_URL'),

  // Application login credentials.
  username: getRequiredEnv('USERNAME'),
  password: getRequiredEnv('PASSWORD'),

  // Optional API authentication token.
  apiToken: getOptionalEnv('API_TOKEN'),
};
