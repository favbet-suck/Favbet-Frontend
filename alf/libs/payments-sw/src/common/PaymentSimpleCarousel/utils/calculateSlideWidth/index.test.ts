import { calculateSlideWidth } from './index';

describe('calculateSlideWidth', () => {
  const wrapperWidth = 448;

  it('returns 0 when slidesCount is 0', () => {
    const expected = 0;

    expect(calculateSlideWidth(0, wrapperWidth)).toEqual(expected);
  });

  it('calculates width for 1 slide', () => {
    const expected = 224;

    expect(calculateSlideWidth(1, wrapperWidth)).toEqual(expected);
  });

  it('calculates width for 2 slides', () => {
    const expected = 220;

    expect(calculateSlideWidth(2, wrapperWidth)).toEqual(expected);
  });

  it('calculates width for 3 slides', () => {
    const expected = 144;

    expect(calculateSlideWidth(3, wrapperWidth)).toEqual(expected);
  });

  it('calculates width for more than 3 slides ', () => {
    const expected = 144;

    expect(calculateSlideWidth(5, wrapperWidth)).toEqual(expected);
  });
});
