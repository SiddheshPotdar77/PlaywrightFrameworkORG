// Import environment configuration.
import { env } from '../config/env.js';

// Define the structure of login test data.
interface LoginCredentials {
  username: string;
  password: string;
}

// Define the structure of negative login test data.
interface NegativeLoginData extends LoginCredentials {
  expectedMessage: string;
}

// Store all OrangeHRM login test data.
export const loginTestData = {

  // Valid login credentials.
  validCredentials: {
    username: env.username,
    password: env.password,
  } satisfies LoginCredentials,

  // Invalid username scenario.
  invalidUsername: {
    username: 'InvalidUser',
    password: env.password,
    expectedMessage: 'Invalid credentials',
  } satisfies NegativeLoginData,

  // Invalid password scenario.
  invalidPassword: {
    username: env.username,
    password: 'InvalidPassword123',
    expectedMessage: 'Invalid credentials',
  } satisfies NegativeLoginData,

  // Invalid username and password scenario.
  invalidCredentials: {
    username: 'InvalidUser',
    password: 'InvalidPassword123',
    expectedMessage: 'Invalid credentials',
  } satisfies NegativeLoginData,

  // Empty username scenario.
  emptyUsername: {
    username: '',
    password: env.password,
    expectedMessage: 'Required',
  } satisfies NegativeLoginData,

  // Empty password scenario.
  emptyPassword: {
    username: env.username,
    password: '',
    expectedMessage: 'Required',
  } satisfies NegativeLoginData,

  // Empty username and password scenario.
  emptyCredentials: {
    username: '',
    password: '',
    expectedMessage: 'Required',
  } satisfies NegativeLoginData,
};
