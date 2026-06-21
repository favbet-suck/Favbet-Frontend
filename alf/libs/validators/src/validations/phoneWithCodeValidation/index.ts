import { identity } from 'lodash-es';
import { checkPhone } from '../../api';
import createAsync from '../../core/createAsync';
import memoization from '../../utils/memoization';
import { allowedCodesValidation } from './utils/allowedCodesValidation';
import getCheckPhoneError from './utils/getCheckPhoneError';

const REQUIRED_FIELD = 1501;

type TypePhoneValue = {
  code: string;
  number: string;
};

type Mapper<T> = (value: T) => TypePhoneValue;

type TypeValidationOptions = {
  allowedCodes?: string[];
  allowedCodesMessage?: string;
};

const phoneWithCodeValidation = <T>(
  mapper: Mapper<T> = identity as Mapper<T>,
  cacheProps: Record<string, unknown>,
  { allowedCodes = [], allowedCodesMessage }: TypeValidationOptions = {}
) => {
  const validator = async (value: T) => {
    const { code, number } = mapper(value);

    if (allowedCodes) {
      allowedCodesValidation(allowedCodes, code, allowedCodesMessage);
    }

    if (!number || !code) {
      return {
        error: 'yes',
        errorCode: REQUIRED_FIELD
      };
    }

    return await checkPhone(`${code}${number}`);
  };

  const passingValidator = cacheProps
    ? memoization(validator, cacheProps)
    : validator;

  return createAsync(passingValidator, {
    errorParser: getCheckPhoneError
  })();
};

export default phoneWithCodeValidation;
