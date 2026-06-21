import asyncValidator, { AsyncValidatorArgFn as Fn } from '../asyncValidator';
import createValidate from '../createValidate';
import getAccountingError from '../getAccountingError';
import { CreateAsyncOptions, CreateAsyncReturn } from './types';

const createAsync = <T = unknown, P extends unknown[] = []>(
  fn: Fn<T, P>,
  { errorParser = getAccountingError }: CreateAsyncOptions = {}
): CreateAsyncReturn => {
  return (...params: P) => {
    const validator = createValidate(asyncValidator);

    return validator(
      (value: unknown) => fn(value as T, ...params),
      ({ error }: { [key: string]: unknown } = {}) => !error,
      ({ errorCode }: { [key: string]: unknown } = {}) =>
        errorParser(errorCode as string)
    );
  };
};

export default createAsync;
