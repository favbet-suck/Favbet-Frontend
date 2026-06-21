import checkIsActivePromo from './index';

describe('checkIsActivePromo', () => {
  it('should return true for an active promo', () => {
    const showFrom: string = '1999-08-01T12:32:00.000Z';
    const showTo: string = '2023-03-13T16:47:00.000Z';

    expect(checkIsActivePromo(showFrom, showTo, false)).toBe(true);
  });

  it('should return false for an inactive promo', () => {
    const showFrom: string = '2023-08-01T12:32:00.000Z';
    const showTo: string = '2023-03-13T16:47:00.000Z';

    expect(checkIsActivePromo(showFrom, showTo, false)).toBe(false);
  });

  it('should return true for a recently played promo', () => {
    const showFrom: string = '1999-08-01T12:32:00.000Z';
    const showTo: string = '1999-03-13T16:47:00.000Z';

    expect(checkIsActivePromo(showFrom, showTo, true)).toBe(true);
  });

  it('should return false for a recently played promo', () => {
    const showFrom: string = '2023-08-01T12:32:00.000Z';
    const showTo: string = '2023-03-13T16:47:00.000Z';

    expect(checkIsActivePromo(showFrom, showTo, true)).toBe(false);
  });
});
