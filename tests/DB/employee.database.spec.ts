// Import Playwright test and expect.
import { test, expect } from '@playwright/test';

// Import reusable database client.
import { BaseDBClient } from '../../utils/BaseDBClient.js';

// Create employee database test suite.
test.describe('Employee Database Testing', () => {
  // Verify employee records from PostgreSQL.
  test('TC01 - Verify employee records', async () => {
    const dbClient = new BaseDBClient();

    try {
      // Fetch all employee records.
      const result = await dbClient.query(
        'SELECT * FROM employees ORDER BY id',
      );

      // Verify employee count.
      expect(result.rows.length).toBeGreaterThan(0);

      // Verify employee data.
      expect(result.rows[0].first_name).toBe('Rahul');
      expect(result.rows[0].last_name).toBe('Sharma');
      expect(result.rows[0].salary).toBe('58000.00');
    } finally {
      // Close database connections.
      await dbClient.close();
    }
  });

// Verify employee details using email.
test('TC02 - Verify employee by email', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Fetch employee using a parameterized query.
    const result = await dbClient.query(
      'SELECT * FROM employees WHERE email = $1',
      ['rahul.sharma@test.com'],
    );

    // Verify employee exists.
    expect(result.rows).toHaveLength(1);

    // Verify employee details.
    expect(result.rows[0].first_name).toBe('Rahul');
    expect(result.rows[0].department).toBe('QA');
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});

    // Verify total employee count in database.
test('TC03 - Verify employee count', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Fetch total employee count.
    const result = await dbClient.query(
      'SELECT COUNT(*) AS total FROM employees',
    );

    // Verify employee count.
    expect(Number(result.rows[0].total)).toBe(2);
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});

// Verify employee salary from database.
test('TC04 - Verify employee salary', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Fetch employee salary using email.
    const result = await dbClient.query(
      'SELECT salary FROM employees WHERE email = $1',
      ['rahul.sharma@test.com'],
    );

    // Verify employee exists.
    expect(result.rows).toHaveLength(1);

    // Verify employee salary.
    expect(result.rows[0].salary).toBe('58000.00');
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});

// Verify employee department from database.
test('TC05 - Verify employee department', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Fetch employee department using email.
    const result = await dbClient.query(
      'SELECT department FROM employees WHERE email = $1',
      ['rahul.sharma@test.com'],
    );

    // Verify employee exists.
    expect(result.rows).toHaveLength(1);

    // Verify employee department.
    expect(result.rows[0].department).toBe('QA');
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});

// Verify non-existing employee returns no records.
test('TC06 - Verify non-existing employee', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Search employee using a non-existing email.
    const result = await dbClient.query(
      'SELECT * FROM employees WHERE email = $1',
      ['notfound@test.com'],
    );

    // Verify no employee record is returned.
    expect(result.rows).toHaveLength(0);
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});

// Verify employees earning above a specified salary.
test('TC07 - Verify employees with salary above 55000', async () => {
  const dbClient = new BaseDBClient();

  try {
    // Fetch employees earning more than 55000.
    const result = await dbClient.query(
      'SELECT * FROM employees WHERE salary > $1',
      [55000],
    );

    // Verify matching employee count.
    expect(result.rows.length).toBeGreaterThan(0);

    // Verify every returned employee meets the salary condition.
    for (const employee of result.rows) {
      expect(Number(employee.salary)).toBeGreaterThan(55000);
    }
  } finally {
    // Close database connections.
    await dbClient.close();
  }
});


  // TC08 - Verify employee salary sorting.
  test('TC08 - Verify employee salary sorting', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT salary FROM employees ORDER BY salary DESC',
      );

      expect(result.rows.length).toBeGreaterThan(0);

      const salaries = result.rows.map((row) => Number(row.salary));

      expect(salaries).toEqual([...salaries].sort((a, b) => b - a));
    } finally {
      await dbClient.close();
    }
  });

  // TC09 - Verify employee department filtering.
  test('TC09 - Verify QA department employees', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT * FROM employees WHERE department = $1',
        ['QA'],
      );

      expect(result.rows.length).toBeGreaterThan(0);

      for (const employee of result.rows) {
        expect(employee.department).toBe('QA');
      }
    } finally {
      await dbClient.close();
    }
  });

  // TC10 - Verify employee count by department.
  test('TC10 - Verify employee count by department', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT COUNT(*) AS total FROM employees WHERE department = $1',
        ['QA'],
      );

      expect(Number(result.rows[0].total)).toBe(1);
    } finally {
      await dbClient.close();
    }
  });

  // TC11 - Verify employee record after UPDATE.
  test('TC11 - Verify updated employee salary', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT salary FROM employees WHERE email = $1',
        ['rahul.sharma@test.com'],
      );

      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].salary).toBe('58000.00');
    } finally {
      await dbClient.close();
    }
  });

  // TC12 - Verify employee record after INSERT.
  test('TC12 - Verify inserted employee record', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT * FROM employees WHERE email = $1',
        ['priya.patil@test.com'],
      );

      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].first_name).toBe('Priya');
    } finally {
      await dbClient.close();
    }
  });

  // TC13 - Verify employee record after DELETE.
  test('TC13 - Verify deleted employee record', async () => {
    const dbClient = new BaseDBClient();

    try {
      const result = await dbClient.query(
        'SELECT * FROM employees WHERE email = $1',
        ['amit.joshi@test.com'],
      );

      expect(result.rows).toHaveLength(0);
    } finally {
      await dbClient.close();
    }
  });

  // TC14 - Verify duplicate email constraint.
  test('TC14 - Verify duplicate email rejection', async () => {
    const dbClient = new BaseDBClient();

    try {
      await expect(
        dbClient.query(
          `INSERT INTO employees
           (first_name, last_name, email, department, salary)
           VALUES ($1, $2, $3, $4, $5)`,
          ['Test', 'User', 'rahul.sharma@test.com', 'QA', 50000],
        ),
      ).rejects.toThrow(/employees_email_key/);
    } finally {
      await dbClient.close();
    }
  });

  // TC15 - Verify NOT NULL constraint.
  test('TC15 - Verify first name NOT NULL constraint', async () => {
    const dbClient = new BaseDBClient();

    try {
      await expect(
        dbClient.query(
          `INSERT INTO employees
           (first_name, last_name, email, department, salary)
           VALUES ($1, $2, $3, $4, $5)`,
          [null, 'Testing', 'null.test@test.com', 'QA', 45000],
        ),
      ).rejects.toThrow(/not-null constraint/);
    } finally {
      await dbClient.close();
    }
  });


});