import type { FullConfig } from '@playwright/test';
import { logger } from '../utils/logger.js';

async function globalTeardown(config: FullConfig): Promise<void> {
  try {
    logger.info('========== GLOBAL TEARDOWN STARTED ==========');

    // Log the completed execution configuration.
    logger.info(`Execution completed for ${config.projects.length} projects`);

    // Add cleanup operations here when external resources are introduced.
    // Example: Delete temporary test data or release database connections.

    logger.info('Global teardown completed successfully');
  } catch (error) {
    logger.error('Global teardown failed', error);
    throw error;
  }
}

export default globalTeardown;
