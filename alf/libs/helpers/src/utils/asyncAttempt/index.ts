import { AsyncError, MaybeAsyncFunction } from './types';

export async function asyncAttempt<
  CustomError extends AsyncError,
  Result,
  Arguments extends unknown[]
>(
  fn: MaybeAsyncFunction<Result, Arguments>,
  ...args: Arguments
): Promise<[CustomError] | [null, Result]> {
  let error: CustomError | null = null;
  let result: Result | undefined;

  try {
    result = await fn(...args);
  } catch (e) {
    error = e as CustomError;
    return [error];
  }

  return [null, result];
}
