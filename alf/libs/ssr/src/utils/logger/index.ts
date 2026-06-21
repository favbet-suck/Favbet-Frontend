import { DateTime } from 'luxon';
import pino, { Logger } from 'pino';
import { getRequestId } from '../httpContext';

let n = 0;

export const logger: Logger = pino(
  {
    timestamp: () => `,"time":"${DateTime.now().setZone('utc')}"`,
    formatters: {
      level: (label) => ({ level: label })
    },
    mixin() {
      return { logId: ++n, requestId: getRequestId() };
    }
  }
  //  log in file for debug
  // pino.destination('./pino-logger.log')
);
