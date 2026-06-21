import { formatCompactAmount } from './index';

describe('formatCompactAmount', () => {
  it('returns non-number values as strings', () => {
    expect(formatCompactAmount('123')).toBe('123');
  });

  it('formats numbers using compact notation', () => {
    expect(formatCompactAmount(1200)).toBe('1.2K');
  });

  it('uses the provided locale for formatting', () => {
    expect(formatCompactAmount(1200, 'uk-UA')).toBe('1,2\u00A0тис.');
  });
});
