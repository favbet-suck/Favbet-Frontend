import { isFunction } from 'lodash-es';
import { asyncAttempt, AsyncError } from '@namespace/helpers';
import {
  AsyncValidatorArgFn,
  AsyncValidatorArgMessageFnArg,
  AsyncValidatorFunction,
  PredicateArg
} from './type';

export type { AsyncValidatorArgFn };

const createEmptyResponse = () => ({
  error: 'no',
  error_code: ''
});

type ValidatorError = AsyncError & { displayMessage: string };

const asyncValidator: AsyncValidatorFunction = async (
  value,
  fn,
  predicate,
  message = 'validators.asyncValidator'
) => {
  if (!value) {
    return createEmptyResponse();
  }

  const [error, response] = await asyncAttempt<
    ValidatorError,
    ReturnType<typeof fn>,
    Parameters<typeof fn>
  >(fn, value);

  if (error) {
    if (error.displayMessage) {
      return error.displayMessage;
    }

    return isFunction(message) ? message(error) : message;
  }

  return (
    predicate(response as PredicateArg) ||
    (isFunction(message)
      ? message(response as unknown as AsyncValidatorArgMessageFnArg)
      : message)
  );
};

export default asyncValidator;
