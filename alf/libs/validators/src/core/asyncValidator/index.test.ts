import asyncValidator from '.';

describe('libs/validators/src/core/asyncValidator', () => {
  const mockDefaultPredicate = jest.fn(() => true);

  it('should return default object when value is not defined', async () => {
    const dummyAsyncFn = jest.fn((): Promise<boolean> => Promise.resolve(true));

    const result = await asyncValidator(
      undefined,
      dummyAsyncFn,
      mockDefaultPredicate,
      ''
    );

    const expected = {
      error: 'no',
      error_code: ''
    };

    expect(result).toEqual(expected);
  });

  it('should return result with successful promise', async () => {
    const checkPositiveAsync = jest.fn(
      (value: unknown): Promise<boolean> => Promise.resolve(Number(value) > 0)
    );

    const result = await asyncValidator(
      1,
      checkPositiveAsync,
      mockDefaultPredicate,
      ''
    );

    const expected = true;

    expect(result).toEqual(expected);
  });

  it('should return result with rejected promise with displayMessage', async () => {
    const error: { displayMessage: string } = {
      displayMessage: 'error-message'
    };

    const dummyAsyncFn = jest.fn((): Promise<never> => Promise.reject(error));

    const result = await asyncValidator(
      '1',
      dummyAsyncFn,
      mockDefaultPredicate,
      'skipped message'
    );

    const expected = 'error-message';

    expect(result).toEqual(expected);
  });

  it('should return result with rejected promise and message as function', async () => {
    const error = { errorCode: 'error message' };

    const dummyAsyncFn = jest.fn((): Promise<never> => Promise.reject(error));

    const message = jest.fn(
      ({ errorCode }: { errorCode: string }) => errorCode
    );

    const result = await asyncValidator(
      '1',
      dummyAsyncFn,
      mockDefaultPredicate,
      message
    );

    expect(result).toEqual('error message');
  });
});
