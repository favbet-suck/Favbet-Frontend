import { AsyncError } from '@namespace/helpers';

export type SuccessResponse = {
  status: string;
  data: object;
};

export type ErrorResponse = AsyncError & {
  status: 'error';
  data?: object;
  errorCode: string;
  message: string;
};
