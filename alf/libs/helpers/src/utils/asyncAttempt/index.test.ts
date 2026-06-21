import { asyncAttempt } from './index';

describe('libs/helpers/src/utils/asyncAttempt', () => {
  it('should return expected data', async () => {
    const promise = (v: number) => Promise.resolve({ data: v });
    const result = await asyncAttempt(promise, 1);
    const expected = [null, { data: 1 }];

    expect(result).toStrictEqual(expected);
  });

  it('should return errored data', async () => {
    const promise = (v: number) => Promise.reject(new Error(v.toString()));
    const expected = [{ error: 1 }];

    try {
      await asyncAttempt(promise, 1);
    } catch (e) {
      expect(e).toStrictEqual(expected);
    }
  });

  it('should return expected data when promice rejects an error', async () => {
    // eslint-disable-next-line prefer-promise-reject-errors
    const promise = (v: number) => Promise.reject({ data: v });
    const result = await asyncAttempt(promise, 1);
    const expected = [{ data: 1 }];

    expect(result).toStrictEqual(expected);
  });
});
