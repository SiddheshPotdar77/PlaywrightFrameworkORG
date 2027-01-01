// Define the expected Employee API response structure.
export const employeeSchema = {
  type: 'object',
  properties: {
    id: { type: 'integer' },
    name: { type: 'string' },
    username: { type: 'string' },
    email: { type: 'string' },
    phone: { type: 'string' },
    website: { type: 'string' },
  },
  required: [
    'id',
    'name',
    'username',
    'email',
    'phone',
    'website',
  ],
  additionalProperties: true,
};

// Define the expected DELETE API response structure.
export const deleteEmployeeSchema = {
  type: 'object',
  maxProperties: 0,
  additionalProperties: false,
};