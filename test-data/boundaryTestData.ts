// Define reusable boundary test data.
export const boundaryTestData = {

  // Positive test data.
  positive: {
    validUsername: 'Admin',
    validPassword: 'admin123',
  },

  // Negative test data.
  negative: {
    invalidUsername: 'InvalidUser',
    invalidPassword: 'InvalidPassword123',
  },

  // Boundary test data.
  boundary: {
    emptyValue: '',
    minimumLength: 'A',
    maximumLength: 'A'.repeat(50),
    longValue: 'A'.repeat(1000),
  },
};