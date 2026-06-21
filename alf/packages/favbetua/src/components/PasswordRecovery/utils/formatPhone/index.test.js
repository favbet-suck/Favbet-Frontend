import { formatPhone } from './index';

describe('packages/favbetua/src/components/PasswordRecovery/utils/formatPhone', () => {
  it('should return valid UA phone number format without "+"', () => {
    const value = '380639533322';
    const result = formatPhone(value);
    const expected = '+380639533322';

    expect(result).toBe(expected);
  });

  it('should return valid UA phone number format with "+"', () => {
    const value = '+380639533322';
    const result = formatPhone(value);
    const expected = '+380639533322';

    expect(result).toBe(expected);
  });
});
