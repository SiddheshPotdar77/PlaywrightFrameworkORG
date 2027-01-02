
// Import reusable API client.
import { BaseApiClient } from './BaseApiClient.js';

// Import centralized environment configuration.
import { env } from '../config/env.js';

// Import reusable runtime schema validator.
import { validateSchema } from '../utils/schemaValidator.js';

// Import Employee response schema.
import { employeeSchema,deleteEmployeeSchema } from '../models/schemas/employee.schema.js';

// Import shared Employee models.
import type {CreateEmployeeRequest,Employee,UpdateEmployeeRequest} from '../models/Employee.js';

// Create Employee API service.
export class EmployeeApi extends BaseApiClient {
  // Build API endpoint using centralized configuration.
  private getEmployeeEndpoint(id?: number): string {
    const endpoint = id ? `/users/${id}` : '/users';

    return new URL(endpoint, env.apiBaseURL).toString();
  }

  // Get employee details by employee ID.
async getEmployeeById(id: number): Promise<Employee> {
  const response = await this.get(this.getEmployeeEndpoint(id));

  await this.verifyStatus(response, 200);

  // Read actual API response data.
  const employee: unknown = await response.json();

  // Validate response structure at runtime.
  validateSchema(employeeSchema, employee);

  return employee as Employee;
}

 // Create a new employee using POST API.
async createEmployee(
  employeeData: CreateEmployeeRequest,
): Promise<Employee> {
  const response = await this.post(
    this.getEmployeeEndpoint(),
    employeeData,
  );

  await this.verifyStatus(response, 201);

  // Read actual API response data.
  const employee: unknown = await response.json();

  // Validate response structure at runtime.
  validateSchema(employeeSchema, employee);

  return employee as Employee;
}

  // Update employee details using PUT API.
async updateEmployee(
  id: number,
  employeeData: UpdateEmployeeRequest,
): Promise<Employee> {
  const response = await this.put(
    this.getEmployeeEndpoint(id),
    employeeData,
  );

  await this.verifyStatus(response, 200);

  // Read actual API response data.
  const employee: unknown = await response.json();

  // Validate response structure at runtime.
  validateSchema(employeeSchema, employee);

  return employee as Employee;
}

  // Delete employee using DELETE API.
async deleteEmployee(id: number): Promise<void> {
  const response = await this.delete(this.getEmployeeEndpoint(id));

  // Verify successful HTTP response.
  await this.verifyStatus(response, 200);

  // Read actual API response data.
  const result: unknown = await response.json();

  // Validate empty DELETE response.
  validateSchema(deleteEmployeeSchema, result);
}

   // Get employees using query parameters.
  async getEmployees(
    params: Record<string, string | number | boolean>,
  ): Promise<Employee[]> {
    // Send GET request with query parameters.
    const response = await this.get(this.getEmployeeEndpoint(), {
      params,
    });

    // Verify successful HTTP response.
    await this.verifyStatus(response, 200);

    // Read API response data.
    const employees: unknown = await response.json();

    // Validate response is an array.
    if (!Array.isArray(employees)) {
      throw new Error('API response must be an array.');
    }

    // Validate each employee response.
    for (const employee of employees) {
      validateSchema(employeeSchema, employee);
    }

    return employees as Employee[];
  }

  // Get employee details using custom request headers.
async getEmployeeWithHeaders(
  id: number,
  headers: Record<string, string>,
): Promise<Employee> {
  const response = await this.get(
    this.getEmployeeEndpoint(id),
    { headers },
  );

  await this.verifyStatus(response, 200);

  const employee: unknown = await response.json();

  validateSchema(employeeSchema, employee);

  return employee as Employee;
}

 // Get response headers for an employee API request.
  async getEmployeeResponseHeaders(
    id: number,
  ): Promise<Record<string, string>> {
    // Send GET request.
    const response = await this.get(this.getEmployeeEndpoint(id));

    // Verify successful response.
    await this.verifyStatus(response, 200);

    // Return actual response headers.
    return response.headers();
  }

}
