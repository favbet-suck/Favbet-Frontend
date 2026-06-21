import { binCardNumberValidate } from './index';

describe('libs/validators/src/validators/binCardNumberValidate', () => {
  const validCard = '4111 1111 1111 1111';

  it('should return true for valid card with matching BIN', () => {
    const cardBIN = [4];

    const result = binCardNumberValidate(validCard, [16], cardBIN);

    expect(result).toBe(true);
  });

  it('should return message for invalid luhn-algorithm card', () => {
    const invalidCard = '1417 1234 5678 9113';
    const cardBIN = [4];

    const result = binCardNumberValidate(invalidCard, [16], cardBIN);

    expect(result).toBe('validators.creditCardValidator');
  });

  it('should return message for BIN mismatch', () => {
    const cardBIN = [5];

    const result = binCardNumberValidate(validCard, [16], cardBIN);

    expect(result).toBe('web.balance.sw.forms.cardBINsportBank');
  });
});
