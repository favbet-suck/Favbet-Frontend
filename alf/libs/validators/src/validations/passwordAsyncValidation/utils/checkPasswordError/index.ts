import { GetPdsErrorFunction } from './types';

export const checkPasswordError: GetPdsErrorFunction = (errorCode) =>
  errorCode ? `checkpassword.error.${errorCode}` : '';
