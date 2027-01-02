// Import PostgreSQL Pool and required types.
import { Pool, type PoolConfig, type QueryResult, type QueryResultRow } from 'pg';

// Import database configuration.
import { dbConfig } from '../config/dbConfig.js';

// Create a reusable database client.
export class BaseDBClient {
  // Maintain a connection pool.
  private readonly pool: Pool;

  // Initialize the database connection pool.
  constructor(config: PoolConfig = dbConfig) {
    this.pool = new Pool(config);
  }

  // Execute SQL queries with optional parameters.
  async query<T extends QueryResultRow = QueryResultRow>(
    sql: string,
    values: (string | number | boolean | Date | null)[] = [],
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(sql, values);
  }

  // Close all database connections.
  async close(): Promise<void> {
    await this.pool.end();
  }
}