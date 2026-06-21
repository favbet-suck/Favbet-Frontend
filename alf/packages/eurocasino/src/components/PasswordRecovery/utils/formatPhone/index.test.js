import { formatPhone } from './index';

describe('packages/eurocasino/src/components/PasswordRecovery/utils/formatPhone', () => {
  it('should return valid UA phone number format without "+"', () => {
    const value = '380639533322';
    const result = formatPhone(value);
    const expected = '+380 63 953 -33 -22';

    expect(result).toBe(expected);
  });

  it('should return valid UA phone number format with "+"', () => {
    const value = '+380639533322';
    const result = formatPhone(value);
    const expected = '+380 63 953 -33 -22';

    expect(result).toBe(expected);
  });
});
