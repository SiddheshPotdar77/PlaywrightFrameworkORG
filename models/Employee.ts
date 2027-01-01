// Define employee creation request structure.
export interface CreateEmployeeRequest {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

// Define employee update request structure.
export interface UpdateEmployeeRequest {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

// Define employee API response structure.
export interface Employee {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}