import { asyncAttempt, camelizeKeys, postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { ErrorResponse, SuccessResponse } from './types';

export const checkPhone = async (
  phone: string
): Promise<{ error: boolean; errorCode?: string }> => {
  const [error] = await asyncAttempt<
    ErrorResponse,
    SuccessResponse,
    Parameters<typeof postAsJson>
  >(postAsJson<SuccessResponse>, {
    url: apiRoutes.checkPhone,
    body: {
      phone_number: phone
    }
  });

  if (error) {
    const camelisedError = camelizeKeys<ErrorResponse>(error);
    const { errorCode = '' } = camelisedError;

    return {
      error: true,
      errorCode
    };
  }
  return {
    error: false
  };
};
