// Import AJV constructor using named import.
import { Ajv } from 'ajv';

// Create a reusable AJV instance.
const ajv = new Ajv({
  allErrors: true,
  strict: true,
});

// Validate API response data against a JSON schema.
export function validateSchema(
  schema: object,
  data: unknown,
): void {
  // Compile the JSON schema.
  const validate = ajv.compile(schema);

  // Validate actual API response data.
  const isValid = validate(data);

  // Throw detailed error when validation fails.
  if (!isValid) {
    throw new Error(
      `API response schema validation failed: ${ajv.errorsText(validate.errors)}`,
    );
  }
}