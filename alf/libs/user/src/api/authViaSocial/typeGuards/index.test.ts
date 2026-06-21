import { isRestrictedUserError } from '.';

describe('isRestrictedUserError', () => {
  it('returns true for valid blockCode object', () => {
    const result = isRestrictedUserError({ blockCode: 'xyz' });
    const expected = true;

    expect(result).toBe(expected);
  });

  it('returns false for object without blockCode', () => {
    const result = isRestrictedUserError({ someOther: true });
    const expected = false;

    expect(result).toBe(expected);
  });

  it('returns false for an array', () => {
    const result = isRestrictedUserError([1, 2, 3]);
    const expected = false;

    expect(result).toBe(expected);
  });
});
