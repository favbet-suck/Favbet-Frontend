import { getRoundedValueByRules } from './index';

describe('getRoundedValueByRules', () => {
  it('rounds using the matching step from default rules', () => {
    expect(getRoundedValueByRules(47)).toBe(50);
  });

  it('rounds values above all limits to the nearest thousand bucket', () => {
    expect(getRoundedValueByRules(12_345)).toBe(12_300);
  });

  it('supports custom rounding rules', () => {
    expect(
      getRoundedValueByRules(7, [
        { limit: 10, step: 2 },
        { limit: 20, step: 5 }
      ])
    ).toBe(8);
  });
});
