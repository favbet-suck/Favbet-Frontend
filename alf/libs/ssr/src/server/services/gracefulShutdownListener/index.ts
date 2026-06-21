import { Server } from 'http';
import { getActiveHandlesAndRequests } from '../../../utils/getActiveHandlesAndRequests';
import { logger } from '../../../utils/logger';

export const gracefulShutdownListener = (server: Server): void => {
  const gracefulShutdown = (reason: NodeJS.Signals): void => {
    logger.error(`${reason} signal received: closing HTTP server`);

    logger.info(`GracefulShutdown:${getActiveHandlesAndRequests()}.`);

    server.close(() => {
      logger.error('HTTP server closed');
    });

    process.exit(0);
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

  process.on('unhandledRejection', (reason: PromiseRejectedResult) => {
    logger.error('Unhandled Promise rejection detected:');
    logger.error(reason);
  });

  process.on('uncaughtException', (error: Error) => {
    logger.error('Uncaught Exception detected:');
    logger.error(error);
  });
};
