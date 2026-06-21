import { getBetsHistory } from './index';

describe('libs/bets/api/getBetsHistory', () => {
  it('should return valid data', async () => {
    const callback = jest
      .fn()
      .mockResolvedValue({ data: { random_prop: true } });
    const result = await getBetsHistory({}, callback);
    const expected = { randomProp: true };

    expect(result).toStrictEqual(expected);
  });
});
