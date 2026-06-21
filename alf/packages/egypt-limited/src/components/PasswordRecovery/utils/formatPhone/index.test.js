import { formatPhone } from './index';

describe('packages/egypt/src/components/PasswordRecovery/utils/formatPhone', () => {
  it('should return valid EG phone number format without "+"', () => {
    const value = '200112345678';
    const result = formatPhone(value);
    const expected = '+200112345678';

    expect(result).toBe(expected);
  });
});
