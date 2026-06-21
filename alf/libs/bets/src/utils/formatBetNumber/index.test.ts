import { formatBetNumber } from './index';

describe('bets/utils', () => {
  it('should format integer numbers without decimal places', () => {
    expect(formatBetNumber(5)).toBe('5');
    expect(formatBetNumber(10)).toBe('10');
    expect(formatBetNumber(0)).toBe('0');
    expect(formatBetNumber(-5)).toBe('-5');
  });

  it('should format decimal numbers with their original precision', () => {
    expect(formatBetNumber(5.5)).toBe('5.5');
    expect(formatBetNumber(10.25)).toBe('10.25');
    expect(formatBetNumber(0.1)).toBe('0.1');
    expect(formatBetNumber(-5.75)).toBe('-5.75');
  });

  it('should handle string number inputs', () => {
    expect(formatBetNumber('5')).toBe('5');
    expect(formatBetNumber('10.25')).toBe('10.25');
    expect(formatBetNumber('-5.75')).toBe('-5.75');
  });

  it('should handle edge cases', () => {
    expect(formatBetNumber(0.0)).toBe('0');
    expect(formatBetNumber(1.0)).toBe('1');
    expect(formatBetNumber('0.0')).toBe('0');
    expect(formatBetNumber('1.0')).toBe('1');
  });
});
