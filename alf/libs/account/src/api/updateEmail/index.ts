import { postAsJson, Response } from '@namespace/helpers';
import { apiRoutes } from '../apiRoutes';

type Error = {
  errorCode: string;
};

const request = (value: string) =>
  postAsJson<Response>(apiRoutes.updateEmail, {
    email: value
  });

const isDuplicateError = (error: Error) => error.errorCode === 'pds_1799';
const isDomainBlockedError = (error: Error) => error.errorCode === 'pds_2000';
const isVerifyLockedError = (error: Error) => error.errorCode === 'pds_1819';

export const updateEmail = {
  request,
  isDuplicateError,
  isDomainBlockedError,
  isVerifyLockedError
} as const;
