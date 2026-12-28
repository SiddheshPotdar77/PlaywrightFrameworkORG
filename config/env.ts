import dotenv from 'dotenv';
import path from 'node:path';

type TestEnvironment = 'qa' | 'uat';

const testEnv = process.env.TEST_ENV ?? 'qa';

if (!['qa', 'uat'].includes(testEnv)) {
  throw new Error(`Unsupported TEST_ENV: ${testEnv}`);
}

const envPath = path.resolve(
  process.cwd(),
  'config',
  'environments',
  `${testEnv}.env`,
);

// Load the selected environment file.
const result = dotenv.config({ path: envPath,override: true, });

if (result.error) {
  throw new Error(`Unable to load environment file: ${envPath}`);
}

// Read mandatory environment variables.
function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

// Export environment configuration.
export const env = {
  testEnv: testEnv as TestEnvironment,
  baseURL: getRequiredEnv('BASE_URL'),
  username: getRequiredEnv('USERNAME'),
  password: getRequiredEnv('PASSWORD'),
};