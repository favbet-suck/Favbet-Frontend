import { getCleanHash } from './index';

describe('getCleanHash', () => {
  it('removes the leading hash', () => {
    expect(getCleanHash('#section')).toBe('section');
  });

  it('returns the value when no hash is present', () => {
    expect(getCleanHash('section')).toBe('section');
  });
});
