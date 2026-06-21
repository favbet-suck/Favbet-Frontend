import { GetCheckPhoneErrorFunction } from './types';

const getCheckPhoneError: GetCheckPhoneErrorFunction = (errorCode) => {
  return errorCode ? `checkphone.error.${errorCode}` : '';
};

export default getCheckPhoneError;
