// Import Faker library.
import { faker } from '@faker-js/faker';

// Create reusable dynamic test data methods.
export class FakerUtils {
  // Generate a random first name.
  static getFirstName(): string {
    return faker.person.firstName();
  }

  // Generate a random last name.
  static getLastName(): string {
    return faker.person.lastName();
  }

  // Generate a random full name.
  static getFullName(): string {
    return faker.person.fullName();
  }

  // Generate a random email address.
  static getEmail(): string {
    return faker.internet.email();
  }

  // Generate a random username.
  static getUsername(): string {
    return faker.internet.username();
  }

  // Generate a random password.
  static getPassword(): string {
    return faker.internet.password({ length: 12 });
  }

  // Generate a random phone number.
  static getPhoneNumber(): string {
    return faker.phone.number();
  }

  // Generate a random company name.
  static getCompanyName(): string {
    return faker.company.name();
  }
}
