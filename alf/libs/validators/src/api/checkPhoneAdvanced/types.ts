import { AsyncError } from '@namespace/helpers';

export type SuccessResponse = {
  status: string;
  errorCode?: string;
};

export type ErrorResponse = AsyncError & {
  status: 'error';
  errorCode: string;
};
