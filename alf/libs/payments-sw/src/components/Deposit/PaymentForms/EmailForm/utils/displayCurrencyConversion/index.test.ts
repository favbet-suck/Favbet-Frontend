import { displayCurrencyConvertation } from './index';

describe('payments-sw/Deposit/PaymentForms/EmailForm/displayConversionText', () => {
  it('pass "enabled" equals true', () => {
    const expected = 'EUR | 10 UAH';
    const result = displayCurrencyConvertation({
      baseCurrency: 'EUR',
      currency: 'UAH',
      enabled: true,
      amount: 10
    });

    expect(expected).toBe(result);
  });

  it('pass "enabled" equals false', () => {
    const expected = 'EUR';
    const result = displayCurrencyConvertation({
      baseCurrency: 'EUR',
      currency: 'UAH',
      enabled: false,
      amount: 10
    });

    expect(expected).toBe(result);
  });
});
