import type { FullConfig } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

async function globalSetup(config: FullConfig): Promise<void> {
  try {
    logger.info('========== GLOBAL SETUP STARTED ==========');

    // Validate the configured application URL.
    if (!env.baseURL) {
      throw new Error('Application base URL is missing');
    }

    // Verify that the application is reachable.
    const response = await fetch(env.baseURL);

    if (!response.ok) {
      throw new Error(
        `Application health check failed: HTTP ${response.status}`,
      );
    }

    // Create execution directories if they do not exist.
    await mkdir('./test-results', { recursive: true });
    await mkdir('./logs', { recursive: true });

    logger.info(`Application URL: ${env.baseURL}`);
    logger.info(`Configured projects: ${config.projects.length}`);
    logger.info('Application health check passed');
    logger.info('Global setup completed successfully');
  } catch (error) {
    logger.error('Global setup failed', error);
    throw error;
  }
}

export default globalSetup;
