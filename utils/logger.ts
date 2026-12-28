
import winston from 'winston';

// Create a centralized Winston logger.
export const logger = winston.createLogger({
  level: 'info',

  // Define the log message format.
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    }),
  ),

  // Store logs in a file and display them in the console.
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: 'logs/test-execution.log',
    }),
  ],
});
