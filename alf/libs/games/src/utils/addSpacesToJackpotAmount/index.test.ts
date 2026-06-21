import { addSpacesToJackpotAmount } from '.';

describe('addSpacesToJackpotAmount', () => {
  it('should format number with spaces for thousands', () => {
    expect(addSpacesToJackpotAmount('1000')).toBe('1 000');
    expect(addSpacesToJackpotAmount(1234567)).toBe('1 234 567');
  });
  it('should handle small numbers without spaces', () => {
    expect(addSpacesToJackpotAmount(999)).toBe('999');
    expect(addSpacesToJackpotAmount('42')).toBe('42');
  });
  it('should handle large numbers with multiple spaces', () => {
    expect(addSpacesToJackpotAmount(1000000000)).toBe('1 000 000 000');
  });
  it('should handle zero', () => {
    expect(addSpacesToJackpotAmount(0)).toBe('0');
  });
  it('should handle negative numbers', () => {
    expect(addSpacesToJackpotAmount('-1234567')).toBe('-1 234 567');
  });
});
