import { asyncAttempt, camelizeKeys, postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { ErrorResponse, SuccessResponse } from './types';

type CheckPasswordArgs = {
  password: string | unknown;
  email?: string;
};

export const checkPassword = async ({ password, email }: CheckPasswordArgs) => {
  const [error] = await asyncAttempt<
    ErrorResponse,
    SuccessResponse,
    Parameters<typeof postAsJson>
  >(postAsJson, {
    url: apiRoutes.checkPassword,
    body: {
      password,
      email
    }
  });

  if (error && error.status === 'error') {
    const { errorCode, data = {} } = camelizeKeys(error);

    return {
      error: true,
      errorCode,
      data
    };
  }

  return { error: false };
};
