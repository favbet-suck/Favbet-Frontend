import memoization from './index';

describe('libs/common/src/utils/memoization', () => {
  it('should return valid result', async () => {
    const cache = {};
    const mockedFn = jest.fn(async () => 'random-result');

    const memoizedFn = memoization(mockedFn, { cache });

    const result = await memoizedFn(1);
    const expected = 'random-result';

    expect(result).toBe(expected);
  });

  it('should evaluate passed function', async () => {
    const cache = {};
    const mockedFn = jest.fn(async () => undefined);

    const memoizedFn = memoization(mockedFn, { cache });

    await memoizedFn('random-param');

    expect(mockedFn).toHaveBeenNthCalledWith(1, 'random-param');
  });

  it('should not evaluate passed function', async () => {
    const cache = {
      'random-param': 'random-result'
    };

    const mockedFn = jest.fn(async () => undefined);

    const memoizedFn = memoization(mockedFn, { cache });

    await memoizedFn('random-param');

    expect(mockedFn).not.toHaveBeenCalled();
  });

  it('should return result from cache', async () => {
    const cache = {
      'random-param': 'random-result'
    };

    const mockedFn = jest.fn(async () => undefined);

    const memoizedFn = memoization(mockedFn, { cache });

    const result = await memoizedFn('random-param');
    const expected = 'random-result';

    expect(result).toBe(expected);
  });
});
