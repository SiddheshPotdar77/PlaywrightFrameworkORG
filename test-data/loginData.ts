import { env } from '../config/env.js';

export const loginTestData = {
  validCredentials: {
    username: env.username,
    password: env.password,
  },

  invalidUsername: {
    username: 'InvalidUser',
    password: env.password,
    expectedMessage: 'Invalid credentials',
  },

  invalidPassword: {
    username: env.username,
    password: 'InvalidPassword123',
    expectedMessage: 'Invalid credentials',
  },

  invalidCredentials: {
    username: 'InvalidUser',
    password: 'InvalidPassword123',
    expectedMessage: 'Invalid credentials',
  },

  emptyUsername: {
    username: '',
    password: env.password,
    expectedMessage: 'Required',
  },

  emptyPassword: {
    username: env.username,
    password: '',
    expectedMessage: 'Required',
  },

  emptyCredentials: {
    username: '',
    password: '',
    expectedMessage: 'Required',
  },
};