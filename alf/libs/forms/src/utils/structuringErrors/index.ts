import { omit } from 'ramda';
import getAccountingError from '@alf/validators/src/core/getAccountingError';
import { FORM_ERRORS_TYPES } from '../../constants';

type GlobalErrorResponse = {
  error?: string;
  status?: string;
  errorCode?: string;
  message?: string;
};

type FieldErrorsResponse = Record<
  string,
  {
    error?: string;
    errorCode?: string;
    value?: string | number;
  }
>;

export type ErrorResponse = GlobalErrorResponse | FieldErrorsResponse;

type GlobalError = {
  key: string;
  error: boolean;
  errorCode: string | undefined;
  message: string;
};

const isGlobalErrorResponse = (
  response: ErrorResponse
): response is GlobalErrorResponse => 'errorCode' in response;

export const isGlobalError = (response: ErrorResponse): boolean =>
  isGlobalErrorResponse(response) &&
  Boolean((response.error || response.status) && response.errorCode);

export const createGlobalError = (
  response: GlobalErrorResponse,
  textPrefix?: string,
  customErrorMessage?: string
): GlobalError => ({
  key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
  error: response.error === 'yes' || response.status === 'error',
  errorCode: response.errorCode,
  message: customErrorMessage || `${textPrefix}${response.errorCode}`
});

export const createFieldErrors = (response: FieldErrorsResponse) =>
  Object.entries(response).map(([key, field]) => {
    const { error = '', errorCode = '', value = '', ...rest } = field || {};

    return {
      key,
      errorCode,
      error: error === 'yes',
      message: getAccountingError(errorCode || ''),
      value,
      ...rest
    };
  });

export const structuringErrors = (
  response: ErrorResponse,
  textPrefix?: string,
  customErrorMessage?: string
) => {
  const errors: GlobalError[] = [];
  let data: FieldErrorsResponse;

  if (isGlobalError(response) && isGlobalErrorResponse(response)) {
    errors.push(createGlobalError(response, textPrefix, customErrorMessage));
    data = omit(['errorCode', 'error', 'status', 'message'], response);
  } else {
    data = response as FieldErrorsResponse;
  }

  return [...errors, ...createFieldErrors(data)];
};
