
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

// Define the log directory.
const LOG_DIRECTORY = 'logs';

// Create a reusable log message format.
const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss',
  }),
  winston.format.errors({
    stack: true,
  }),
  winston.format.splat(),
  winston.format.printf(({ timestamp, level, message, stack }) => {
    return `${timestamp} [${level.toUpperCase()}]: ${stack || message}`;
  }),
);

// Create a centralized Winston logger.
export const logger = winston.createLogger({
  // Set the logging level based on the environment.
  level: process.env.LOG_LEVEL || 'info',

  // Apply the common log format.
  format: logFormat,

  // Configure console and rotating file transports.
  transports: [
    // Display logs in the terminal.
    new winston.transports.Console(),

    // Rotate execution logs daily and retain them for 14 days.
    new DailyRotateFile({
      dirname: LOG_DIRECTORY,
      filename: 'test-execution-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '14d',
      level: 'info',
    }),

    // Rotate error logs separately and retain them for 30 days.
    new DailyRotateFile({
      dirname: LOG_DIRECTORY,
      filename: 'error-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '30d',
      level: 'error',
    }),
  ],

  // Store uncaught exceptions separately.
  exceptionHandlers: [
    new DailyRotateFile({
      dirname: LOG_DIRECTORY,
      filename: 'exceptions-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '30d',
    }),
  ],

  // Store unhandled promise rejections separately.
  rejectionHandlers: [
    new DailyRotateFile({
      dirname: LOG_DIRECTORY,
      filename: 'rejections-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '30d',
    }),
  ],

  // Prevent Winston from automatically exiting after an exception.
  exitOnError: false,
});
