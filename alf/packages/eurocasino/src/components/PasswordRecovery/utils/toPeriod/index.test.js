import { toPeriod } from './index';

describe('packages/eurocasino/src/components/PasswordRecovery/utils/toPeriod', () => {
  it('should return valid period', () => {
    const value = 60_000;
    const result = toPeriod(value);
    const expected = 60_000_000 - Date.now();

    expect(result).toBe(expected);
  });
});
