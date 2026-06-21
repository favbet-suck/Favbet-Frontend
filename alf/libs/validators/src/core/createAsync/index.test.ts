import getAccountingError from '../getAccountingError';
import createAsync from '.';

jest.mock('../getAccountingError');

describe('createAsync', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('should call asyncValidator with success', async () => {
    const mockAsyncValidator = jest.fn((value) => Promise.resolve(value));
    const validator = createAsync(mockAsyncValidator);
    const result = validator();

    await result.validate(true);

    expect(mockAsyncValidator).toHaveBeenNthCalledWith(1, true);
  });

  it('should call syncValidator with success', async () => {
    const mockSyncValidator = jest.fn((value) => value);
    const validator = createAsync(mockSyncValidator);
    const result = validator();

    await result.validate(true);

    expect(mockSyncValidator).toHaveBeenNthCalledWith(1, true);
  });

  it('should return correct value on success with predicate', async () => {
    const mockAsyncValidator = jest.fn((value) => Promise.resolve(value));
    const makeValidator = createAsync(mockAsyncValidator);
    const validator = makeValidator();
    const result = await validator.validate('1');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should call getAccountingError', async () => {
    const error = { error: true, errorCode: '123' };
    const erroredAsyncValidator = jest.fn(() => Promise.resolve(error));

    const makeValidator = createAsync(erroredAsyncValidator);
    const validator = makeValidator();

    await validator.validate(1);

    expect(getAccountingError).toHaveBeenNthCalledWith(1, '123');
  });
});
