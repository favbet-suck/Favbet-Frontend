import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson } from '@namespace/helpers';
import { Error } from './types';

export const saveEmail = (
  value: string
): Promise<{ status?: string; errorCode: string }> =>
  postAsJson(ENDPOINTS.USER.SAVE_EMAIL, { email: value });

export const isEmailUsedError = (error: Error) =>
  error.errorCode === 'pds_1799';

export const isDomainBlockedError = (error: Error) =>
  error.errorCode === 'pds_2000';
