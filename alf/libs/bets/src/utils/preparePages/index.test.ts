import { preparePages } from './index';

describe('libs/bets/utils/preparePages', () => {
  it('should return valid data', () => {
    const data = {
      paginatorNext: [2],
      paginatorPrev: [0],
      paginatorCurrent: 1
    };
    const result = preparePages(data);
    const expected = [0, 1, 2];

    expect(result).toStrictEqual(expected);
  });
});
