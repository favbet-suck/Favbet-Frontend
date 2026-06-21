import { asyncAttempt, camelizeKeys, standartPost } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { ApiReturn } from '../types';
import { ErrorResponse, SuccessResponse } from './types';

export const checkPhoneAdvanced = async (phone: string): ApiReturn => {
  const [error] = await asyncAttempt<
    ErrorResponse,
    SuccessResponse,
    Parameters<typeof standartPost>
  >(standartPost<SuccessResponse>, apiRoutes.checkPhoneAdvanced, {
    phone_number: phone
  });

  if (error) {
    const { errorCode = '' } = camelizeKeys<ErrorResponse>(error);
    return {
      errorCode,
      error: true
    };
  }

  return {
    error: false
  };
};
