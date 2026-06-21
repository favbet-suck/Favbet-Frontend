import { AsyncError } from '@namespace/helpers';

export type SuccessResponse = {
  status: string;
  data?: unknown;
};

export type ErrorResponse = AsyncError & {
  status: 'error';
  errorCode: string;
};
